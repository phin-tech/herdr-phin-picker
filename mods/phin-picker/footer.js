// The line of keys under the list. Pure, so Node can test it.

import { hasActions } from "./rows.js";

// What tab does on this row, or null when it does nothing.
function tabHint(row, level) {
  if (!row) return null;
  const listsRepos = level === "projects" || level === "org";
  const onDisk = (row.kind === "project" || row.kind === "space") && row.path;
  if (listsRepos && (row.kind === "clone" || onDisk)) return "⇥ branches";
  if (row.kind === "stack") return "⇥ choose";
  if (row.kind === "org") return "⇥ search";
  if (level === "actions") return row.argv ? "⇥ saved prompts" : null;
  return level !== "prompts" && hasActions(row) ? "⇥ actions" : null;
}

// `level` is the kind of list on screen, and `row` the one picked in it, if any.
export function footerText({ row, level, debug = false }) {
  if (row?.kind === "provider") return `${row.needs ? "↵ add arguments" : "↵ run"}   ⇥ options   esc close`;
  if (row?.kind === "provider_action") return "↵ run · type arguments first   esc back";
  return [
    level === "actions" ? "↵ do it · type a prompt for the agent" : "↵ open",
    tabHint(row, level),
    level === "branches" || level === "org" ? "⌃R fetch" : null,
    "esc back",
    debug ? "debug log on" : null,
  ].filter(Boolean).join("   ");
}
