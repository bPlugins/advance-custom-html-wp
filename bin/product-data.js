#!/usr/bin/env node
/**
 * Refreshes src/admin/utils/product.json: the plans and prices shown on
 * the Pricing and Feature Comparison tabs of the Help & Demos page.
 *
 * The plugin ships this data, so the administrator's browser requests nothing from our servers.
 * Only the ids and prices are taken from the API; plan names and feature lists are in src/admin/utils/data.js,
 * where they can be translated.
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
        { id: free.id, name: free.name },
        { id: pro.id, name: pro.name, pricing: pro.pricing },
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
