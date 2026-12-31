// The publishing sync owns A:J and O only. Keep social copy, Buffer Ready
// and Refactored out of every write, including headers and new rows.
const headers = [
  "Pub Date", "Title", "Slug", "URL", "Subtitle", "Description",
  "Tags", "Tier", "Hero Image", "Status",
];

function urlKey(url) {
  return url?.replace(/^https?:\/\/(www\.)?amidthenoise\.com/, "").replace(/\/$/, "");
}

export function planSheetUpdates(posts, values = []) {
  const [header, ...rows] = values;
  if (header && (headers.some((name, i) => header[i] !== name) || header[14] !== "File")) {
    throw new Error("Unexpected editorial sheet columns. Check Sheet1 before syncing.");
  }

  const existing = new Map(rows.map((row, i) => [urlKey(row[3]), i]));
  const updates = [];
  const additions = [];
  for (const post of posts) {
    const metadata = [
      post.pubDate, post.title, post.slug, post.url, post.subtitle,
      post.description, post.tags, post.tier, post.heroImage, post.status,
    ];
    const i = existing.get(urlKey(post.url));
    if (i === undefined) {
      additions.push({ metadata, file: post.file });
      continue;
    }
    if (metadata.some((value, j) => value !== (rows[i][j] ?? ""))) {
      updates.push({ range: `Sheet1!A${i + 2}:J${i + 2}`, values: [metadata] });
    }
    if (rows[i][14] !== post.file) {
      updates.push({ range: `Sheet1!O${i + 2}`, values: [[post.file]] });
    }
  }

  const added = additions.length;
  if (!header) additions.unshift({ metadata: headers, file: "File" });
  if (additions.length) {
    const start = values.length + 1;
    const end = values.length + additions.length;
    updates.push(
      { range: `Sheet1!A${start}:J${end}`, values: additions.map(row => row.metadata) },
      { range: `Sheet1!O${start}:O${end}`, values: additions.map(row => [row.file]) },
    );
  }
  return { updates, added };
}
