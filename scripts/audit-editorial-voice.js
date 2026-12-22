import fs from "node:fs";
import path from "node:path";
import fg from "fast-glob";
import matter from "gray-matter";

const targets = new Set(process.argv.slice(2).map(file => path.normalize(file)));
const today = new Date().toISOString().slice(0, 10);
const patterns = /\b(?:the older I get|that may be why|the strange thing about|civili[sz]ations?)\b/gi;

const peerReview = [
  ["particular/particularly", /\bparticular(?:ly)?\b/gi],
  ["considerable/considerably", /\bconsiderabl[ey]\b/gi],
  ["extraordinary/extraordinarily", /\bextraordinar(?:y|ily)\b/gi],
  ["remarkable/remarkably", /\bremarkabl[ey]\b/gi],
  ["occasionally", /\boccasionally\b/gi],
  ["reasonably", /\breasonably\b/gi],
];

function load(file) {
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const date = data.pubDate ? new Date(data.pubDate).toISOString().slice(0, 10) : "";
  const paragraphs = content
    .replace(/^```[^]*?^```.*$/gm, "")
    .replace(/^(?:>|#|---).*$/gm, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_]/g, "")
    .split(/\n\s*\n/).map(p => p.trim().replace(/\s+/g, " ")).filter(Boolean);
  const copy = paragraphs.join(" ");
  const links = new Set([
    ...Array.from(content.matchAll(/(?:\]\(|href=["'])(?:https?:\/\/(?:www\.)?amidthenoise\.com)?(\/writing\/[\w/-]+)/g), m => m[1].replace(/\/$/, "")),
    ...(data.relatedEssays ?? []).map(slug => "/writing/" + slug),
    ...(data.nextExperiment ? ["/writing/" + data.nextExperiment] : []),
  ]);
  return { file, date, paragraphs, copy, links, listed: date && !data.draft && !data.unlisted };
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
  for (const link of essay.links) {
    const linked = essays.get("src/pages" + link + ".md");
    if (linked?.listed) selected.add(linked);
  }
  selected.add(essay);
}

const review = targets.size ? [...selected].sort(compare) : sequence;
console.log("Review in context. Counts never require a cut. * marks a requested essay. No files changed.");
const counts = new Map();
const sentences = new Intl.Segmenter("en", { granularity: "sentence" });
for (const { file, date, paragraphs, copy } of review) {
  const body = paragraphs.join(" ");
  const hits = body.match(patterns) ?? [];
  const unique = new Set(hits.map(h => /^civ/i.test(h) ? "civilization" : h.toLowerCase()));
  const qualifiers = new Map();
  for (const [family, pattern] of peerReview) {
    const count = copy.match(pattern)?.length ?? 0;
    if (!count) continue;
    const key = "peer review: " + family;
    qualifiers.set(key, count);
    unique.add(key);
  }
  const last = paragraphs.at(-1) ?? "";
  const sentenceText = last.replace(/\b(Ms|Mr|Mrs|Dr|Prof)\.(?=\s+[A-Z])/g, "$1");
  if (/^I\b/.test(last) && [...sentences.segment(sentenceText)].length === 1)
    unique.add("standalone I ending");
  for (const key of unique) counts.set(key, (counts.get(key) ?? 0) + 1);
  if (!targets.size && !unique.size) continue;
  console.log(targets.has(file) ? "*" : " ", date || "undated", file,
    [...unique].map(key => qualifiers.has(key) ? key + " ×" + qualifiers.get(key) : key).join(" / "));
  if (targets.size && paragraphs.length) {
    console.log("  Opens:", paragraphs[0].split(/(?<=[.!?])\s/)[0]);
    console.log("  Ends:", paragraphs.slice(-2).join(" ¶ "));
  }
}
console.log("Essays reviewed:", review.length, "Essays containing each cue:", Object.fromEntries(counts));
