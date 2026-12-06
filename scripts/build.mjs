import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { links, pages } from "./content.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const isPreview = process.argv.includes("--preview");
const output = resolve(root, isPreview ? ".preview" : "public");
const publicUrl = process.env.KODINAR_SITE_URL || "";
const examples = isPreview ? (await import("./examples.mjs")).examples : {};

const [home, interior, header, footer] = await Promise.all(
  ["home.html", "interior.html", "header.html", "footer.html"].map((file) =>
    readFile(resolve(root, "site", file), "utf8"),
  ),
);

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function meta(link, description) {
  const title = link.path === "/" ? "KODINAR | Bersama Membina Nilai" : `${link.title} | KODINAR`;
  const canonical = publicUrl && !isPreview ? new URL(link.path, publicUrl).href : "";
  return `<title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="theme-color" content="#0B2D25">
  <meta property="og:locale" content="ms_MY">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="KODINAR">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  ${canonical ? `<link rel="canonical" href="${escapeHtml(canonical)}">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta property="og:image" content="${escapeHtml(new URL("/assets/muafakat.webp", canonical).href)}">` : ""}
  ${isPreview ? '<meta name="robots" content="noindex, nofollow">' : ""}`;
}

function nav(current, items = links) {
  return items.map(({ path, title }) =>
    `<a href="${path}" class="link-underline"${path === current ? ' aria-current="page"' : ""}>${title}</a>`,
  ).join("\n");
}

function cards(items) {
  return `<div class="detail-grid">${items.map(([title, copy]) =>
    `<article class="detail-card"${/^(Sedar|Faham|Simpan)EMAS$/.test(title) ? ` id="${title.toLowerCase()}"` : ""}><h3>${escapeHtml(title)}</h3><p>${escapeHtml(copy)}</p></article>`,
  ).join("")}</div>`;
}

function section({ title, introduction, cards: items, steps, questions }) {
  return `<section class="detail-section">
  <h2>${escapeHtml(title)}</h2>
  ${introduction ? `<p class="detail-lede">${escapeHtml(introduction)}</p>` : ""}
  ${items ? cards(items) : ""}
  ${steps ? `<ol class="detail-steps">${steps.map(([heading, copy]) =>
    `<li><h3>${escapeHtml(heading)}</h3><p>${escapeHtml(copy)}</p></li>`,
  ).join("")}</ol>` : ""}
  ${questions ? `<div class="detail-faq">${questions.map(([heading, copy]) =>
    `<details><summary>${escapeHtml(heading)}</summary><p>${escapeHtml(copy)}</p></details>`,
  ).join("")}</div>` : ""}
  </section>`;
}

function sample(path) {
  const example = examples[path];
  if (!example) return "";
  return `<section class="preview-example detail-section" aria-label="${escapeHtml(example.title)}">
  <span class="preview-label">Kandungan contoh</span>
  <h2>${escapeHtml(example.title)}</h2>
  ${cards(example.cards)}
  </section>`;
}

const coverPhotos = {
  "/korporat/": ["komuniti", "Sukarelawan bekerjasama menyediakan barangan keperluan."],
  "/kerjasama-koperasi/": ["perniagaan", "Perbincangan antara pengusaha tentang produk tempatan."],
  "/pendidikan-emas/": ["emas", "Dinar emas bersama kanta pembesar."],
};

function render(link) {
  const page = pages[link.path];
  const photo = coverPhotos[link.path];
  const replacements = {
    COVER: photo ? `<img class="cover-photo" src="/assets/${photo[0]}.webp" alt="${escapeHtml(photo[1])}" width="750" height="500" decoding="async">` : "",
    META: meta(link, page?.introduction || "Koperasi Serbaguna Dinar Berhad membina jaringan kerjasama koperasi dan memperkasa anggota melalui pendidikan."),
    BADGE: link.path === "/pendidikan-emas/" ? '<figure class="badge"><img src="/assets/dinar.jpeg" alt="Badge Dinar KODINAR"><figcaption>Badge Dinar KODINAR</figcaption></figure>' : "",
    NAV: nav(link.path),
    DESKTOP_NAV: nav(link.path, links.slice(1)),
    PREVIEW: isPreview ? '<aside class="preview-banner">Pratonton dalaman · Kandungan contoh ditandakan pada setiap bahagian.</aside>' : "",
    SAMPLE: sample(link.path),
    TITLE: page ? escapeHtml(link.title) : "",
    INTRO: page ? escapeHtml(page.introduction) : "",
    SECTIONS: page ? page.sections.map(section).join("\n") : "",
    NEXT_PATH: page?.callToAction.path || "",
    NEXT_TITLE: page?.callToAction.title || "",
  };
  const layout = (page ? interior : home)
    .replace("<!-- HEADER -->", () => header)
    .replace("<!-- FOOTER -->", () => footer);
  return layout.replace(/<!-- ([A-Z_]+) -->/g, (marker, key) =>
    Object.hasOwn(replacements, key) ? replacements[key] : marker,
  );
}

await mkdir(output, { recursive: true });
await cp(resolve(root, "site", "assets"), resolve(output, "assets"), { recursive: true });
for (const link of links) {
  const file = resolve(output, `.${link.path}index.html`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, render(link));
}
console.log(`Dibina: ${output}`);
