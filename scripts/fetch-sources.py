"""Downloads the pinned source of every theme family in scripts/catalog.json.

Usage: python -I scripts/fetch-sources.py <cache-dir>

Sources are data only: each package's JSON files are extracted and nothing in them is run.
  openvsx      an extension package from open-vsx.org, at a pinned version
  marketplace  an extension package from the VS Code Marketplace, at a pinned version
  vscode-repo  theme files from github.com/microsoft/vscode at a pinned ref
"""
import concurrent.futures as cf
import gzip
import io
import json
import sys
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = Path(sys.argv[1])
CATALOG = json.loads((ROOT / "scripts" / "catalog.json").read_text(encoding="utf-8"))


def fetch(url):
    request = urllib.request.Request(url, headers={"User-Agent": "claude-themes-build", "Accept-Encoding": "gzip"})
    data = urllib.request.urlopen(request, timeout=120).read()
    return gzip.decompress(data) if data[:2] == b"\x1f\x8b" else data


def extract_package(source_id, vsix):
    archive = zipfile.ZipFile(io.BytesIO(vsix))
    dest = (CACHE / source_id).resolve()
    for name in archive.namelist():
        if not name.startswith("extension/") or "node_modules/" in name or not name.endswith(".json"):
            continue
        relative = Path(name[len("extension/") :])
        target = (dest / relative).resolve()
        # Refuse any entry that would land outside this source's folder (zip slip).
        if relative.is_absolute() or ".." in relative.parts or not target.is_relative_to(dest):
            raise ValueError(f"unsafe path in {source_id}: {name}")
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(archive.read(name))
    return source_id


def get(source):
    kind, source_id = source["type"], source["id"]
    if kind == "openvsx":
        namespace, name = source_id.split(".", 1)
        meta = json.loads(fetch(f"https://open-vsx.org/api/{namespace}/{name}/{source['version']}"))
        return extract_package(source_id, fetch(meta["files"]["download"]))
    if kind == "marketplace":
        publisher, name = source_id.split(".", 1)
        url = (
            f"https://marketplace.visualstudio.com/_apis/public/gallery/publishers/{publisher}"
            f"/vsextensions/{name}/{source['version']}/vspackage"
        )
        return extract_package(source_id, fetch(url))
    if kind == "vscode-repo":
        dest = CACHE / source_id / "themes"
        dest.mkdir(parents=True, exist_ok=True)
        for path in source["files"]:
            url = f"https://raw.githubusercontent.com/microsoft/vscode/{source['ref']}/extensions/{path}"
            (dest / Path(path).name).write_bytes(fetch(url))
        return source_id
    raise ValueError(f"unknown source type {kind}")


sources = []
for family in CATALOG["families"]:
    entries = family["source"] if isinstance(family["source"], list) else [family["source"]]
    sources.extend(entries)

with cf.ThreadPoolExecutor(6) as pool:
    for done in pool.map(get, sources):
        print("fetched", done)
