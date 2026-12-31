import { planSheetUpdates } from "./editorial-sheet-updates.js";
import { decodeHTML } from "entities";
import fs from "fs";
import path from "path";
import readline from "readline";
import fg from "fast-glob";
import matter from "gray-matter";
import { google } from "googleapis";

const POSTS_PATH = "src/pages";
const SHEET_ID = "1F50_7L__NgD3wlDd68ny0L9wXfmhfDH-CwcXNP8XeYA";
const SHEET_RANGE = "Sheet1!A1:O";
const TOKEN_PATH = "scripts/token.json";
const CREDENTIALS_PATH = "scripts/credentials.json";
const SCOPES = [
  "https://www.googleapis.com/auth/calendar",
  "https://www.googleapis.com/auth/spreadsheets",
];

function loadPosts() {
  // Include authored pages, excluding legacy aliases and generated navigation.
  const files = fg.sync(`${POSTS_PATH}/**/*.{md,mdx,astro}`, {
    ignore: ["src/pages/career/case-studies/content/**", "src/pages/404.astro",
      "src/pages/search/**", "src/pages/sitemap.astro", "src/pages/writing/tag/**"],
  });

  return files
    .map((file) => {
      const raw = fs.readFileSync(file, "utf-8");
      const route = path.relative(POSTS_PATH, file).split(path.sep).join("/")
        .replace(/\.(mdx?|astro)$/, "").replace(/(^|\/)index$/, "");
      const slug = path.basename(route) || "home";
      const url = new URL(route ? `/${route}/` : "/", "https://www.amidthenoise.com").href;
      let data;
      if (file.endsWith(".astro")) {
        if (raw.includes("Astro.redirect(") || route.includes("[")) return null;
        const html = fs.readFileSync(path.join(process.env.EDITORIAL_DIST || "dist", route, "index.html"), "utf8");
        data = {
          title: decodeHTML(html.match(/<title>(.*?)<\/title>/s)?.[1] ?? slug).replace(/ \| Amid the Noise$/, ""),
          description: decodeHTML(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ""),
        };
      } else {
        data = matter(raw).data;
      }

      return {
        pubDate: data.pubDate || "",
        title: data.title || "Untitled",
        slug,
        url,
        subtitle: data.subtitle || "",
        description: data.description || "",
        tags: Array.isArray(data.tags) ? data.tags.join(", ") : "",
        tier: data.tier || "",
        heroImage: data.heroImage || "",
        status: data.draft ? "Draft" : data.unlisted ? "Unlisted" : new Date(data.pubDate) > new Date() ? "Scheduled" : "Published",
        file,
      };
    })
    .filter(Boolean)
    .sort((a, b) => (a.pubDate || "9999").localeCompare(b.pubDate || "9999") || a.url.localeCompare(b.url));
}

async function authorize() {
  const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, "utf-8"));
  const { client_secret, client_id, redirect_uris } = credentials.installed;

  const oAuth2Client = new google.auth.OAuth2(
    client_id,
    client_secret,
    redirect_uris[0]
  );

  if (fs.existsSync(TOKEN_PATH)) {
    const token = JSON.parse(fs.readFileSync(TOKEN_PATH, "utf-8"));
    oAuth2Client.setCredentials(token);
    return oAuth2Client;
  }

  return getAccessToken(oAuth2Client);
}

function getAccessToken(oAuth2Client) {
  return new Promise((resolve, reject) => {
    const authUrl = oAuth2Client.generateAuthUrl({
      access_type: "offline",
      scope: SCOPES,
    });

    console.log("\nAuthorize this app by visiting this URL:\n");
    console.log(authUrl);

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    rl.question("\nPaste the authorization code here: ", (code) => {
      rl.close();

      oAuth2Client.getToken(code, (err, token) => {
        if (err) return reject(err);

        oAuth2Client.setCredentials(token);
        fs.writeFileSync(TOKEN_PATH, JSON.stringify(token), { mode: 0o600 });
        console.log("\nToken stored to", TOKEN_PATH);

        resolve(oAuth2Client);
      });
    });
  });
}

async function main() {
  const posts = loadPosts();
  const auth = await authorize();
  const sheets = google.sheets({ version: "v4", auth });
  const { data } = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID, range: SHEET_RANGE, valueRenderOption: "FORMULA",
  });
  const { updates, added } = planSheetUpdates(posts, data.values);
  console.log(`${posts.length} entries, ${updates.length} write ranges, ${added} additions.`);
  if (process.argv.includes("--check")) {
    for (const update of updates) console.log("Would update", update.range);
    console.log("No changes made.");
    return;
  }
  if (updates.length) await sheets.spreadsheets.values.batchUpdate({
    spreadsheetId: SHEET_ID, requestBody: { valueInputOption: "RAW", data: updates },
  });
}

main().catch((error) => {
  console.error("Sync failed:", error.message);
  process.exitCode = 1;
});
