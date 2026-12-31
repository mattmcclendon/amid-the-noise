import assert from "node:assert/strict";
import test from "node:test";
import { planSheetUpdates } from "./editorial-sheet-updates.js";

const header = ["Pub Date", "Title", "Slug", "URL", "Subtitle", "Description", "Tags",
  "Tier", "Hero Image", "Status", "LinkedIn Blurb", "Facebook Blurb", "Twitter/X Blurb",
  "Buffer Ready", "File", "Refactored"];
const post = { pubDate: "2027-01-01", title: "Title", slug: "test", url: "https://www.amidthenoise.com/test/",
  subtitle: "", description: "", tags: "", tier: "tier-1", heroImage: "", status: "Scheduled", file: "test.md" };
const row = [...Object.values(post).slice(0, 10), "LinkedIn", "Facebook", "=B2", true, post.file, true];
const next = { ...post, url: "/other/", file: "other.md" };

test("social fields and manual flags alone never trigger a write", () => {
  assert.deepEqual(planSheetUpdates([post], [header, row]).updates, []);
});
test("existing and new rows write only metadata and file paths", () => {
  const changed = { ...post, title: "Edited", file: "new.md" };
  const { updates, added } = planSheetUpdates([changed, next], [header, row]);
  assert.equal(added, 1);
  assert.deepEqual(updates.map(u => u.range), ["Sheet1!A2:J2", "Sheet1!O2", "Sheet1!A3:J3", "Sheet1!O3:O3"]);
  assert.deepEqual(updates.map(u => u.values[0].length), [10, 1, 10, 1]);
  assert.deepEqual(updates[3].values, [["other.md"]]);
});
test("empty sheet and batched additions never write social headers or placeholders", () => {
  const { updates, added } = planSheetUpdates([post, next], []);
  assert.equal(added, 2);
  assert.deepEqual(updates.map(u => u.range), ["Sheet1!A1:J3", "Sheet1!O1:O3"]);
  assert.deepEqual(updates[0].values.map(r => r.length), [10, 10, 10]);
  assert.deepEqual(updates[1].values, [["File"], ["test.md"], ["other.md"]]);
});
test("a moved Buffer column in a managed range stops sync", () => {
  const shifted = [...header];
  shifted[14] = "Buffer Ready";
  assert.throws(() => planSheetUpdates([post], [shifted]), /Unexpected/);
});
