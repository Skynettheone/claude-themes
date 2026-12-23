// Checks listings in creators/ before they go live:
//   npm run check:creators                     every listing
//   npm run check:creators -- login/theme ...  only these
//   --offline     skip everything that needs the network
//   --root <dir>  check the creators/ folder of another checkout
// It downloads the listed repositories and reads them, but never runs their code.
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";
import { parseArgs, promisify } from "node:util";
import { accessOf } from "./access.mjs";
import {
  checkFiles,
  listFolders,
  readListing,
  strayFiles,
} from "./listings.mjs";
import { parseCommand } from "./rules.mjs";
import { filesIn, hiddenParts, linksIn, pluginsIn } from "./plugin.mjs";
import { findSource, licenseFiles, licenseOf } from "./source.mjs";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    offline: { type: "boolean", default: false },
    root: { type: "string", default: ".." },
  },
});
const root = resolve(values.root);
const run = promisify(execFile);
const work = mkdtempSync(join(tmpdir(), "creators-"));
const git = (args, cwd) =>
  run(
    "git",
    ["-c", "core.symlinks=false", "-c", "core.hooksPath=/dev/null", ...args],
    {
      cwd,
      timeout: 180_000,
      maxBuffer: 64 * 1024 * 1024,
      env: {
        ...process.env,
        GIT_TERMINAL_PROMPT: "0",
        GIT_LFS_SKIP_SMUDGE: "1",
      },
    },
  );
const once = new Map();
const cached = (key, make) => {
  if (!once.has(key)) once.set(key, make());
  return once.get(key);
};
class Problem extends Error {}

/** A checkout of the repository at the listing's commit. */
const checkout = ({ repo, commit }) =>
  cached(repo + "@" + commit, async () => {
    const source = await cached(repo, async () => {
      const folder = mkdtempSync(join(work, "repo-"));
      try {
        // Commits first, then only the files of the commit that is checked.
        await git([
          "clone",
          "-q",
          "--bare",
          "--filter=tree:0",
          `https://github.com/${repo}`,
          folder,
        ]);
      } catch {
        throw new Problem(
          `Couldn't download https://github.com/${repo}. Is it public?`,
        );
      }
      return folder;
    });
    // GitHub also serves commits that exist only in a fork, so check where it belongs.
    try {
      await git(["merge-base", "--is-ancestor", commit, "HEAD"], source);
    } catch {
      throw new Problem(
        `"commit" ${commit.slice(0, 7)} isn't on the main branch of ${repo}. Use a commit from that branch.`,
      );
    }
    const folder = mkdtempSync(join(work, "tree-"));
    await git(["worktree", "add", "-q", "--detach", folder, commit], source);
    return folder;
  });

async function unzip(file) {
  const folder = mkdtempSync(join(work, "zip-"));
  try {
    await run("unzip", ["-q", "-o", file, "-d", folder], { timeout: 60_000 });
  } catch {
    throw new Problem("The theme's zip file can't be opened.");
  }
  return folder;
}
async function download({ url, sha256 }) {
  const response = await fetch(url);
  if (!response.ok) throw new Problem(`Couldn't download ${url}.`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (createHash("sha256").update(bytes).digest("hex") !== sha256)
    throw new Problem(`${url} doesn't match its checksum.`);
  const file = join(mkdtempSync(join(work, "download-")), "plugin.zip");
  writeFileSync(file, bytes);
  return unzip(file);
}
/** The only plugin in a folder. */
function pluginIn(folder) {
  const found = pluginsIn(folder);
  if (found.length > 1)
    throw new Problem(
      `There is more than one plugin there. Set "path" to the folder of this theme.`,
    );
  return found[0];
}
/** Links and other repositories inside a folder of a checkout, which has them as plain files. */
async function linksAt(tree, folder) {
  const { stdout } = await git(["ls-tree", "-r", "-z", "HEAD"], tree);
  return stdout
    .split("\0")
    .filter((row) => /^(120000|160000) /.test(row))
    .map((row) => row.slice(row.indexOf("\t") + 1))
    .filter((name) => !folder || name.startsWith(folder + "/"));
}

const validate = (folder) =>
  cached("validate " + folder, async () => {
    // An empty settings folder, so nothing personal is read or changed.
    const config = join(work, "config");
    mkdirSync(config, { recursive: true });
    const options = {
      timeout: 120_000,
      maxBuffer: 64 * 1024 * 1024,
      env: { PATH: process.env.PATH, HOME: config, CLAUDE_CONFIG_DIR: config },
    };
    const command = process.env.CLAUDE_BIN ?? "claude";
    try {
      return JSON.parse(
        (await run(command, ["plugin", "validate", "--json", folder], options))
          .stdout,
      );
    } catch (error) {
      if (error.code === "ENOENT")
        throw new Error(
          "Claude Code isn't installed, so access can't be checked.",
        );
      // A plugin with mistakes still gets a report, with exit code 1.
      try {
        return JSON.parse(error.stdout);
      } catch {
        return undefined;
      }
    }
  });

async function checkSource(listing, warnings) {
  const { data } = listing;
  const tree = await checkout(data);
  const files = licenseFiles(
    readdirSync(tree, { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name),
  );
  const found = files.map((name) =>
    licenseOf(readFileSync(join(tree, name), "utf8")),
  );
  if (!files.length) found.push("none");
  // Some repositories offer a choice, with one file for each license.
  if (!found.includes(data.license)) {
    if (found[0])
      throw new Problem(
        `"license" must be "${found[0]}", as in the repository.`,
      );
    warnings.push(
      `We don't recognize the text of ${files[0]}. Check that it is ${data.license}.`,
    );
  }

  let folder;
  const parsed = parseCommand(data.install.command);
  if (parsed) {
    const manifest = join(tree, ".claude-plugin/marketplace.json");
    if (!existsSync(manifest))
      throw new Problem(
        `${data.repo} has no .claude-plugin/marketplace.json, so the command can't work. Use "install.link".`,
      );
    let marketplace;
    try {
      marketplace = JSON.parse(readFileSync(manifest, "utf8"));
    } catch {
      throw new Problem(
        `.claude-plugin/marketplace.json in ${data.repo} isn't valid JSON.`,
      );
    }
    const source = findSource(marketplace, {
      ...parsed,
      repo: data.repo,
      path: data.path,
    });
    if (source.problem) throw new Problem(source.problem);
    folder = source.archive
      ? pluginIn(
          await cached(source.archive.url, () => download(source.archive)),
        )
      : join(tree, source.folder);
  } else {
    const path = join(tree, data.path ?? "");
    if (!existsSync(path))
      throw new Problem(
        `"path" ${data.path} isn't in ${data.repo} at that commit.`,
      );
    const zipped = path.endsWith(".zip");
    if (statSync(path).isDirectory() === zipped)
      throw new Problem(`"path" must be the plugin's folder or its zip file.`);
    folder = pluginIn(zipped ? await cached(path, () => unzip(path)) : path);
  }
  if (!folder || !existsSync(join(folder, ".claude-plugin/plugin.json")))
    throw new Problem(
      `Couldn't find a plugin there. Set "path" to the plugin's folder or zip file.`,
    );

  // What was checked has to be what people install.
  const inTree = !relative(tree, folder).startsWith("..");
  const [link] = inTree
    ? await linksAt(tree, relative(tree, folder))
    : linksIn(folder);
  if (link)
    throw new Problem(
      `${link} is a link to somewhere else. Replace it with the real file or folder.`,
    );
  const [hidden] = hiddenParts(folder, filesIn(folder));
  if (hidden) throw new Problem(hidden);

  const access = accessOf(await validate(folder));
  if (access.join() !== [...data.access].join())
    throw new Problem(
      `Access doesn't match the code. Use "access": ${JSON.stringify(access)}`,
    );
  if (access.includes("unknown"))
    throw new Problem(
      "Part of this theme can't be checked automatically. The owner has to look at it before merging.",
    );
  if (data.repo.split("/")[0].toLowerCase() !== listing.login)
    warnings.push(
      `${data.creator.github} doesn't own ${data.repo}. Check that they made it.`,
    );
  const author = process.env.PR_AUTHOR?.toLowerCase();
  if (author && author !== listing.login)
    warnings.push(`This was sent by ${author}, not by ${data.creator.github}.`);
}

// Text from a listing goes to the log, so keep it on one line.
const line = (text) =>
  text.replace(/[\p{Cc}\u2028\u2029]+/gu, " ").slice(0, 400);
async function checkOne(folder) {
  if (
    !/^[^/.][^/]*\/[^/.][^/]*$/.test(folder) ||
    !existsSync(join(root, "creators", folder))
  )
    return {
      folder,
      problems: ["This folder doesn't exist. Use creators/<login>/<theme>."],
      warnings: [],
    };
  const listing = readListing(root, folder);
  const warnings = [];
  const problems = [...listing.problems, ...(await checkFiles(listing))];
  if (!problems.length && !values.offline)
    try {
      await checkSource(listing, warnings);
    } catch (error) {
      problems.push(
        error instanceof Problem
          ? error.message
          : `The check itself failed. The owner has to look at it: ${error.message}`,
      );
    }
  return { folder, problems, warnings };
}

const queue = positionals.length
  ? [...new Set(positionals)]
  : listFolders(root);
const total = queue.length;
let failed = 0;
const stray = strayFiles(root);
for (const file of stray)
  console.log(
    line(`✗ ${file}: remove it, or move it into creators/<login>/<theme>/.`),
  );
try {
  const worker = async () => {
    for (let folder; (folder = queue.shift());) {
      const { problems, warnings } = await checkOne(folder);
      if (problems.length) failed++;
      console.log((problems.length ? "✗ " : "✓ ") + line(folder));
      for (const problem of problems) console.log("    Fix: " + line(problem));
      for (const warning of warnings)
        console.log("    Owner, look at this: " + line(warning));
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
} finally {
  rmSync(work, { recursive: true, force: true });
}
console.log(
  failed
    ? `${failed} of ${total} listings need a change.`
    : `${total} listings are ready.`,
);
process.exitCode = failed || stray.length ? 1 : 0;
