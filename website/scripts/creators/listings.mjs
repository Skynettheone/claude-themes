// Reads the listings in creators/ and checks their files.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { checkListing } from "./rules.mjs";
import { checkSvg } from "./svg.mjs";

const kilobytes = 1024;
export const limits = { still: 300 * kilobytes, motion: 200 * kilobytes };

const folders = (path) =>
  readdirSync(path, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

/** Every theme folder, as "login/slug". */
export function listFolders(root) {
  const base = join(root, "creators");
  if (!existsSync(base)) return [];
  return folders(base).flatMap((login) =>
    folders(join(base, login)).map((slug) => `${login}/${slug}`),
  );
}

/** Files that sit outside a theme's folder, where nothing would check them. */
export function strayFiles(root) {
  const base = join(root, "creators");
  if (!existsSync(base)) return [];
  const loose = (path, prefix) =>
    readdirSync(path, { withFileTypes: true })
      .filter((entry) => !entry.isDirectory())
      .map((entry) => prefix + entry.name);
  return [
    ...loose(base, "creators/"),
    ...folders(base).flatMap((login) =>
      loose(join(base, login), `creators/${login}/`),
    ),
  ];
}

/**
 * One listing with its problems.
 * @param {string} root The repository.
 * @param {string} folder "login/slug".
 */
export function readListing(root, folder) {
  const [login, slug] = folder.split("/");
  const directory = join(root, "creators", login, slug);
  const entries = readdirSync(directory, { withFileTypes: true });
  const files = entries.map((entry) => entry.name);
  const place = { login, slug, directory, files };
  // A link or a folder could point outside, so only plain files are read.
  const odd = entries.find((entry) => !entry.isFile());
  if (odd)
    return {
      ...place,
      data: undefined,
      problems: [`Remove ${odd.name}. Only plain files are allowed.`],
    };
  if (!files.includes("theme.json"))
    return { ...place, data: undefined, problems: ["Add theme.json."] };
  let data;
  try {
    data = JSON.parse(readFileSync(join(directory, "theme.json"), "utf8"));
  } catch (error) {
    return {
      ...place,
      data: undefined,
      problems: [`theme.json isn't valid JSON: ${error.message}`],
    };
  }
  return { ...place, data, problems: checkListing(data, place) };
}

/** Problems with a listing's pictures. */
export async function checkFiles({ directory, files }) {
  const problems = [];
  const tooBig = (file, limit) => {
    const size = statSync(join(directory, file)).size;
    if (size > limit)
      problems.push(
        `${file} is ${Math.ceil(size / kilobytes)} KB. Make it ${limit / kilobytes} KB or smaller.`,
      );
  };
  if (files.includes("preview.webp")) {
    tooBig("preview.webp", limits.still);
    try {
      const image = await sharp(
        readFileSync(join(directory, "preview.webp")),
      ).metadata();
      if (image.format !== "webp")
        problems.push("preview.webp must be a real WebP picture.");
      if (image.width !== 1280 || image.height !== 800)
        problems.push(
          `preview.webp is ${image.width} x ${image.height}. Make it 1280 x 800.`,
        );
      if ((image.pages ?? 1) > 1)
        problems.push(
          "preview.webp must be a still picture. Put the moving scene in preview.svg.",
        );
    } catch {
      problems.push("preview.webp must be a real WebP picture.");
    }
  }
  if (files.includes("preview.svg")) {
    tooBig("preview.svg", limits.motion);
    problems.push(
      ...checkSvg(readFileSync(join(directory, "preview.svg"), "utf8")).map(
        (problem) => "preview.svg: " + problem,
      ),
    );
  }
  return problems;
}
