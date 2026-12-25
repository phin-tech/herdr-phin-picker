// `just ship` bumps the version but writes no Changelog, so this stops it until the
// version it's about to make has an entry: node scripts/changelog.js patch

import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

export const modVersion = () => JSON.parse(read("mods/phin-picker/mod.json")).version;
export const changelogVersions = () => [...read("RECIPE.md").matchAll(/^### (\d+\.\d+\.\d+) \(/gm)].map((m) => m[1]);

export function bumped(version, part) {
  const [major, minor, patch] = version.split(".").map(Number);
  const next = { major: [major + 1, 0, 0], minor: [major, minor + 1, 0], patch: [major, minor, patch + 1] }[part];
  if (!next) throw new Error(`ship takes patch, minor or major, not ${part}`);
  return next.join(".");
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  try {
    const next = bumped(modVersion(), process.argv[2]);
    if (changelogVersions()[0] !== next) throw new Error(`RECIPE.md has no Changelog entry for ${next} at the top; add one, commit and push it, then ship`);
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
}
