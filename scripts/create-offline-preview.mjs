import { readFile, writeFile } from "node:fs/promises";
// Keep index.html for hosting and add a file-based preview beside it.
const html = await readFile("dist/index.html", "utf8");
const jsPath = html.match(/<script[^>]+src="([^"]+)"/)[1];
const cssPath = html.match(/<link[^>]+href="([^"]+\.css)"/)[1];
const readBuilt = (path) =>
  readFile(`dist/${path.replace(/^\.?\//, "")}`, "utf8");
const js = await readBuilt(jsPath);
// External CSS resolves fonts relative to dist/assets; inline CSS resolves from dist.
const css = (await readBuilt(cssPath)).replace(
  /url\((["']?)([^)"']+)\1\)/g,
  (match, quote, url) => {
    if (/^(data:|https?:|\/|#)/.test(url)) return match;
    return `url(${quote}./assets/${url.replace(/^\.\//, "")}${quote})`;
  },
);
const preview = html
  .replace(/<script type="module"[^>]*><\/script>/, "")
  .replace(/<link rel="stylesheet"[^>]*>/, "")
  .replace("</head>", `<style>${css}</style></head>`)
  .replace("</body>", `<script type="module">${js}</script></body>`);
await writeFile("dist/offline.html", preview);
console.log("Server-free preview: dist/offline.html");
