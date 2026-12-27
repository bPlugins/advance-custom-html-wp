#!/usr/bin/env node
/**
 * Makes zip/advance-custom-html.zip, the file for WordPress.org: only the compiled plugin.
 * The source (src/, bin/, package files, build setup) stays in this public repository; see
 * "Source Code" in readme.txt.
 *
 *   npm run plugin-zip      (run `npm run build` first)
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const SLUG = "advance-custom-html";
const SHIPS = ["advance-custom-html.php", "readme.txt", "build", "includes", "languages", "vendor"];
const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "zip");
const STAGE = path.join(OUT, SLUG);
const ZIP = path.join(OUT, `${SLUG}.zip`);

const stop = (message) => {
  fs.rmSync(STAGE, { recursive: true, force: true });
  console.error(message);
  process.exit(1);
};

// The version must be the same everywhere.
const read = (file) => fs.readFileSync(path.join(ROOT, file), "utf8");
const main = read("advance-custom-html.php");
const version = JSON.parse(read("package.json")).version;
const found = {
  "plugin header": (main.match(/\* Version: (\S+)/) || [])[1],
  ACHB_VERSION: (main.match(/'ACHB_VERSION', '([^']+)'/) || [])[1],
  "readme Stable tag": (read("readme.txt").match(/^Stable tag: *(\S+)/im) || [])[1],
  "readme changelog": (read("readme.txt").match(/== Changelog ==\s+= (\S+)/) || [])[1],
};
for (const [where, value] of Object.entries(found)) {
  if (value !== version) stop(`Version in ${where} is ${value}, package.json says ${version}.`);
}

fs.rmSync(STAGE, { recursive: true, force: true });
fs.rmSync(ZIP, { force: true });
fs.mkdirSync(STAGE, { recursive: true });
for (const name of SHIPS) {
  fs.cpSync(path.join(ROOT, name), path.join(STAGE, name), {
    recursive: true,
    filter: (file) => path.basename(file) !== ".DS_Store",
  });
}

// Nothing of the Pro version, no keys and no source may slip in.
const files = fs.readdirSync(STAGE, { recursive: true }).map((file) => String(file).split(path.sep).join("/"));
const wrong = files.filter((file) => /^vendor\/freemius\/|freemius-config|license-activation|\.env|\.map$|\.zip$|(^|\/)src\//.test(file));
if (wrong.length) stop(`These files must not ship:\n  ${wrong.join("\n  ")}`);

if (process.platform === "win32") {
  execFileSync("C:/Windows/System32/tar.exe", ["-a", "-c", "-f", `${SLUG}.zip`, SLUG], { cwd: OUT });
} else {
  execFileSync("zip", ["-rqX", `${SLUG}.zip`, SLUG], { cwd: OUT });
}
fs.rmSync(STAGE, { recursive: true, force: true });
console.log(`zip/${SLUG}.zip, version ${version}, ${Math.round(fs.statSync(ZIP).size / 1024)} KB`);
