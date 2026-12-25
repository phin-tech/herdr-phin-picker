import test from "node:test";
import assert from "node:assert/strict";
import { footerText } from "../mods/phin-picker/footer.js";

const tab = (level, row) => footerText({ level, row }).split("   ").find((part) => part.startsWith("⇥")) ?? null;

test("tab says where it goes from each row", () => {
  for (const level of ["projects", "org"]) {
    assert.equal(tab(level, { kind: "clone" }), "⇥ branches");
    assert.equal(tab(level, { kind: "project", path: "/r" }), "⇥ branches");
    assert.equal(tab(level, { kind: "space", path: "/r" }), "⇥ branches");
  }
  assert.equal(tab("projects", { kind: "org" }), "⇥ search");
  assert.equal(tab("projects", { kind: "link" }), "⇥ actions");
  assert.equal(tab("branches", { kind: "worktree" }), "⇥ actions");
  assert.equal(tab("actions", { kind: "stack" }), "⇥ choose");
  assert.equal(tab("actions", { kind: "action", argv: ["claude"] }), "⇥ saved prompts");
});

test("tab isn't offered where it does nothing", () => {
  assert.equal(tab("projects", undefined), null);
  assert.equal(tab("projects", { kind: "space", path: "" }), null);
  assert.equal(tab("branches", { kind: "space", path: "/r" }), null);
  assert.equal(tab("branches", { kind: "prunable" }), null);
  assert.equal(tab("actions", { kind: "action", argv: null }), null);
  assert.equal(tab("prompts", { kind: "prompt" }), null);
});

test("the rest follows the level, and debug says it's on", () => {
  assert.equal(footerText({}), "↵ open   esc back");
  assert.equal(footerText({ level: "branches" }), "↵ open   ⌃R fetch   esc back");
  assert.equal(footerText({ level: "actions" }), "↵ do it · type a prompt for the agent   esc back");
  assert.equal(footerText({ level: "projects", debug: true }), "↵ open   esc back   debug log on");
});

test("a provider's rows have their own keys", () => {
  assert.equal(footerText({ level: "projects", row: { kind: "provider" } }), "↵ run   ⇥ options   esc close");
  assert.equal(footerText({ level: "projects", row: { kind: "provider", needs: true } }), "↵ add arguments   ⇥ options   esc close");
  assert.equal(footerText({ level: "provider_actions", row: { kind: "provider_action" } }), "↵ run · type arguments first   esc back");
});
