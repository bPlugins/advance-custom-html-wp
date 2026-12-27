#!/usr/bin/env node
/**
 * Refreshes src/admin/utils/product.json: the plans, prices and free vs Pro feature lists shown on
 * the Pricing and Feature Comparison tabs of the Help & Demos page.
 *
 * The plugin ships this data, so the administrator's browser requests nothing from our servers.
 * Only prices are taken from the API; the feature lists are written here (see below).
 *
 * Run by hand before a release, then rebuild and commit product.json:
 *
 *   npm run product-data && npm run build
 *
 * If the API can't be reached the saved file is kept and a warning is printed.
 */

const fs = require("fs");
const path = require("path");

const PRODUCT_ID = "16894";
const URL = `https://api.bplugins.com/wp-json/bpl/v1/products/${PRODUCT_ID}`;
const OUT = path.join(__dirname, "..", "src", "admin", "utils", "product.json");

// What each version really does, so a change on the sales site can't misstate the free plugin here.
// Keep in step with `proFeatures` in src/admin/utils/data.js and the lists in readme.txt.
const FREE = [
  "Run your own HTML, CSS and JavaScript on the page",
  "Edit code and preview output together",
  "Live Output Preview",
  "Autocomplete suggestions",
  "Draggable Preview Panel",
  "Editor Font Size",
  "4 editor themes",
  "Line numbers and word wrap in the editor",
  "Title bar and copy button in the editor",
  "Fully responsive",
  "Lightweight and fast",
];

const PRO = [
  "Show the code to visitors with syntax highlighting",
  "40+ editor themes",
  "More languages: PHP, Python, Java, SQL and JSON",
  "Copy button type, text and position",
  "Tab size, Fold gutter, Highlight active line and code suggestion settings",
  "Editor height and width",
  "Run the code in a sandbox iframe with its own size",
];

const features = (titles) => titles.map((title) => ({ title, description: null }));

(async () => {
  try {
    const res = await fetch(URL, { signal: AbortSignal.timeout(20000) });
    if (!res.ok) {
      throw new Error(`${res.status} ${res.statusText}`);
    }
    const data = await res.json();
    const free = data.plans?.find((p) => "free" === p.name);
    const pro = data.plans?.find((p) => "pro" === p.name);
    if (String(data.id) !== PRODUCT_ID || !free || !pro?.pricing?.length) {
      throw new Error("unexpected answer (wrong product, or no plans)");
    }

    const out = {
      id: PRODUCT_ID,
      slug: data.slug,
      title: data.title,
      plans: [
        { id: free.id, name: free.name, title: free.title, description: free.description, features: features(FREE) },
        { id: pro.id, name: pro.name, title: pro.title, description: pro.description, pricing: pro.pricing, features: features([...FREE, ...PRO]) },
      ],
    };

    const json = JSON.stringify(out, null, 2) + "\n";
    const old = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8").replace(/\r\n/g, "\n") : "";
    fs.writeFileSync(OUT, json);
    console.log(old === json ? "Product data unchanged." : "Product data updated.");
  } catch (e) {
    if (!fs.existsSync(OUT)) {
      console.error(`Product data: ${e.message}, and no saved copy exists.`);
      process.exit(1);
    }
    console.warn(`Product data not refreshed (${e.message}); the saved copy is used.`);
  }
})();
