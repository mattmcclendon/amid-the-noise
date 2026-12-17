import fs from "node:fs";
import path from "node:path";
import fg from "fast-glob";
import matter from "gray-matter";

const targets = new Set(process.argv.slice(2).map(file => path.normalize(file)));
const today = new Date().toISOString().slice(0, 10);
const patterns = /\b(?:the older I get|that may be why|the strange thing about|civili[sz]ations?)\b/gi;

function load(file) {
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const date = data.pubDate ? new Date(data.pubDate).toISOString().slice(0, 10) : "";
  const paragraphs = content
    .replace(/^```[^]*?^```.*$/gm, "")
    .replace(/^(?:>|#|---).*$/gm, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_]/g, "")
    .split(/\n\s*\n/).map(p => p.trim().replace(/\s+/g, " ")).filter(Boolean);
  return { file, date, paragraphs, listed: date && !data.draft && !data.unlisted };
}

const compare = (a, b) => a.date.localeCompare(b.date) || a.file.localeCompare(b.file);
const essays = new Map(fg.sync("src/pages/writing/**/*.md").map(f => [f, load(f)]));
const sequence = [...essays.values()].filter(e => e.listed).sort(compare);
const selected = new Set();
for (const file of targets) {
  const essay = essays.get(file) ?? load(file);
  const neighbors = sequence.filter(e => e !== essay && (essay.date || e.date <= today));
  const index = essay.date ? neighbors.filter(e => compare(e, essay) < 0).length : neighbors.length;
  neighbors.slice(Math.max(0, index - 3), index + 3).forEach(e => selected.add(e));
  selected.add(essay);
}

const review = targets.size ? [...selected].sort(compare) : sequence;
console.log("Editorial prompts only. * marks a requested essay. No files changed.");
const counts = new Map();
for (const { file, date, paragraphs } of review) {
  const hits = paragraphs.join(" ").match(patterns) ?? [];
  const unique = new Set(hits.map(h => /^civ/i.test(h) ? "civilization" : h.toLowerCase()));
  for (const key of unique) counts.set(key, (counts.get(key) ?? 0) + 1);
  if (!targets.size && !hits.length) continue;
  console.log(targets.has(file) ? "*" : " ", date || "undated", file, [...unique].join(" / "));
  if (targets.size && paragraphs.length) {
    console.log("  Opens:", paragraphs[0].split(/(?<=[.!?])\s/)[0]);
    console.log("  Ends:", paragraphs.at(-1).split(/(?<=[.!?])\s/).at(-1));
  }
}
console.log("Essays reviewed:", review.length, "Essays containing each cue:", Object.fromEntries(counts));
