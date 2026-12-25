import test from "node:test";
import assert from "node:assert/strict";
import { bumped, changelogVersions, modVersion } from "../scripts/changelog.js";

const versions = changelogVersions();

test("the newest Changelog entry is the mod's version, or the next one waiting to ship", () => {
  const version = modVersion();
  const allowed = [version, ...["patch", "minor", "major"].map((part) => bumped(version, part))];
  assert.ok(allowed.includes(versions[0]), `${versions[0]} isn't one of ${allowed.join(", ")}`);
  assert.ok(versions.includes(version), `no entry for ${version}`);
});

test("bumping resets what's below", () => {
  assert.equal(bumped("0.4.5", "patch"), "0.4.6");
  assert.equal(bumped("0.4.5", "minor"), "0.5.0");
  assert.equal(bumped("0.4.5", "major"), "1.0.0");
  assert.throws(() => bumped("0.4.5", "beta"), /beta/);
});

test("the Changelog runs newest first with no repeats", () => {
  const key = (v) => v.split(".").reduce((n, part) => n * 1000 + Number(part), 0);
  const sorted = [...new Set(versions)].sort((a, b) => key(b) - key(a));
  assert.deepEqual(versions, sorted);
});
