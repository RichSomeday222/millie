import { readFile, writeFile } from "node:fs/promises";
// The Vercel entry remains index.html. This additional preview needs no server.
const html = await readFile("dist/index.html", "utf8");
const jsPath = html.match(/<script[^>]+src="([^"]+)"/)[1];
const cssPath = html.match(/<link[^>]+href="([^"]+\.css)"/)[1];
const js = (await readFile(`dist${jsPath}`, "utf8")).replaceAll(
  "/assets/",
  "./assets/",
);
const css = (await readFile(`dist${cssPath}`, "utf8")).replaceAll(
  "/assets/",
  "./assets/",
);
const preview = html
  .replace(/<script type="module"[^>]*><\/script>/, "")
  .replace(/<link rel="stylesheet"[^>]*>/, "")
  .replace("/assets/brand/favicon.svg", "./assets/brand/favicon.svg")
  .replace("</head>", `<style>${css}</style></head>`)
  .replace("</body>", `<script type="module">${js}</script></body>`);
await writeFile("dist/offline.html", preview);
console.log("Server-free preview: dist/offline.html");
