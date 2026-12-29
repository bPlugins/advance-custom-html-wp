/**
 * drop-unused-css.js — webpack plugin used by webpack.config.js.
 *
 * Two stylesheets of this plugin include shared bpl-tools styles (checked out next to this plugin;
 * never edited). After webpack has written and minified them, this plugin
 *
 * 1. removes the rules for component variants this plugin never renders (`selectors`, `keyframes`);
 * 2. ties the few general rules to this plugin's own panels and block (`scope`), so they can't touch
 *    the rest of the editor. The added part sits in :where(), which has no specificity: the rules win
 *    and lose against other CSS exactly as before;
 * 3. gives every class name without a prefix the prefix "achb-", and the CSS variables a name of their own, as
 *    bin/babel-prefix-classes.js does in the JavaScript.
 *
 * Nothing else changes (the remaining CSS keeps its order and formatting).
 *
 * Every pattern names a class that the matching JavaScript never outputs. When bpl-tools is updated,
 * run `node bin/drop-unused-css.js --check` after a build: it prints any listed class that the built JS
 * uses again (it must print "ok").
 *
 * postcss comes with @wordpress/scripts (no extra dependency).
 */
const postcss = require("postcss");
const { prefixClass, prefixVariable } = require("./babel-prefix-classes");

// This block's settings (the class on its tab panel in Settings.js). WordPress prints pop-ups at the end of the
// page, outside that panel, so they are matched by "this block's settings are open".
const SETTINGS = ".achb-settings";
const OPEN = `:where(body:has(${SETTINGS}))`;
const PANELS = `:where(${SETTINGS},body:has(${SETTINGS}) .bPlDropdownPopover)`;
const BLOCK = '[data-type="bplugins/custom-html"]';

const RULES = {
  // Block editor (build/block/index.js).
  "block/index.css": {
    selectors: [
      /^\.(gap\d+|m[lr]\d+|mt(?!(5|10|20)$)\d+|mb(?!5$)\d+)$/, // Spacing helpers; used: mt5, mt10, mt20, mb5.
      /\.bPlBlockIcon\b/, // The block has its own icon.
      /\.bPlNowEditing\b/,
      /\.bPlInspectorInfo\b/,
      /\.bPlCustomPopover(Wrapper|Children)\b/,
      /\.bPlColorPopover\b/,
      /\.bPlDropdownPopover \.bPlTypoFontNote\b/, // Hidden in src/block/editor.css.
      /\.bPlNotice\.(info|success|warning|danger)\b/, // Every notice is status "premium".
      /\.(addItem|bplItemTitle|itemAction|helpTooltip|helpItem|rateUs)\b/, // Repeater items and help panels.
      /\.components-datetime\b/, // No date settings.
      /\.components-(radio-control|checkbox-control|custom-gradient-picker|form-token-field)/, // No such controls.
      /\.flex[1-6]\b/,
      /\.bPlTabPanel\.(mini|small)\b/, // The settings tabs have the normal size.
      /\.bPlAutoTab\b/, // Not used by the settings tabs.
      /^\.bPlToolbar \.dashicon$/, // The toolbar has text buttons.
    ],
    keyframes: [],
    scope: [
      [/^\.(mt5|mt10|mt20|mb5)$/, (s) => `${PANELS} ${s}`],
      [/^\.components-button\.has-icon \.dashicon$/, (s) => `${PANELS} ${s}`],
      [/^\.edit-post-visual-editor \.editor-styles-wrapper$/, (s) => `${s}:where(:has(${BLOCK}))`],
      [/^\.(block-editor-block-list__block|wp-block)\[data-align=['"]?full['"]?\]$/, (s) => `${s}:where(${BLOCK},:has(>${BLOCK}))`],
      [/^\.bPl(TabPanel|PanelBody|Notice)\b/, (s) => s.replace(/^\.bPl\w+/, (c) => `${c}:where(${SETTINGS},${SETTINGS} *)`)],
      [/^\.bPl/, (s) => `${OPEN} ${s}`], // Pop-ups and the controls they share with the panels.
    ],
    needs: ["achb-settings"],
    tokens: ["bPlAutoTab", "bPlBlockIcon", "bPlNowEditing", "bPlInspectorInfo", "bPlCustomPopover", "bPlColorPopover", 'status:"info"', 'status:"success"', 'status:"warning"', 'status:"danger"', "addItem", "bplItemTitle", "itemAction", "helpTooltip", "helpItem", "rateUs", "RadioControl", "CheckboxControl", "GradientPicker", "FormTokenField"],
  },
  // Help & Demos page (build/admin-dashboard.js).
  "admin-dashboard.css": {
    selectors: [
      /\.bPlVideoModal\w*/, // No video.
      /\.closeModal\b/,
      /\.pricingLicenseSwitcher\b/, // One plan only.
      /\.pricingLicenseBtn\b/,
      /\.pricingMultiPlanFeatures\b/,
      /\.pricingFeatureCheck\b/,
      /\.bPlDashboardPricingLoading\b/, // The plans are shipped with the plugin, so nothing loads.
      /\.pricingLoadingSpinner\b/,
      /\.bPlDashboardFeatureCompareLoading\b/,
      /\.fcSpinner\b/,
      /\.bPlDashboardDemosGallery\b/, // Demos are a list, not a gallery.
      /\.bPlDashboardDemos[^,{]*\.actions\b/,
      /\.bPlDashboardButtons\b/,
      /\.bPlDashboardContainer\b/,
      /\.planBadge\.isPro\b/,
      /\.videoBtn\b/, // Getting Started has no video link.
      /\.changelogBadge\b/, // Plain release notes; every release is "new" or "update".
      /\.changelog\.(fix|fixing|improve|improvement|security|default)\b/,
      /\.bPlButton[^\s,]*\.variant-(secondary|danger)\b/, // Every button is primary.
      /\.bPlButton[^\s,]*\.(white|outline)\b/,
      /\.bPlButton[^\s,]*\.size-\w+/,
    ],
    keyframes: ["bPlVideoBtnSlideInRight", "bPlVideoBtnSlideInLeft", "bPlVideoFadeIn", "bPlVideoPop", "bplPricingSpin", "bplFeatureCompareSpin"],
    scope: [],
    tokens: ["bPlVideoModal", "closeModal", "pricingLicenseSwitcher", "pricingLicenseBtn", "pricingMultiPlanFeatures", "pricingFeatureCheck", "bPlDashboardPricingLoading", "pricingLoadingSpinner", "bPlDashboardFeatureCompareLoading", "fcSpinner", "bPlDashboardDemosGallery", 'achb-actions"', "bPlDashboardButtons", "bPlDashboardContainer", "achb-planBadge achb-isPro", 'variant:"', 'size:"', "achb-white", "achb-outline", "videoBtn", "changelogBadge"],
  },
};

function clean(css, { selectors, keyframes, scope }) {
  const root = postcss.parse(css);
  const removed = [];

  root.walkAtRules(/keyframes$/i, (at) => {
    if (keyframes.includes(at.params.trim())) {
      removed.push(`@keyframes ${at.params}`);
      at.remove();
    }
  });

  root.walkRules((rule) => {
    if ("atrule" === rule.parent?.type && /keyframes$/i.test(rule.parent.name)) {
      return;
    }
    const keep = rule.selectors.filter((s) => !selectors.some((re) => re.test(s)));
    removed.push(...rule.selectors.filter((s) => !keep.includes(s)));
    if (!keep.length) {
      rule.remove();
      return;
    }
    const next = keep.map((s) => scope.find(([re]) => re.test(s))?.[1](s) ?? s);
    if (next.join() !== rule.selectors.join()) {
      rule.selector = next.join(",");
    }
  });

  root.walkRules((rule) => {
    if (/\./.test(rule.selector)) {
      rule.selector = rule.selector.replace(/\.([A-Za-z_][\w-]*)/g, (m, name) => `.${prefixClass(name)}`);
    }
  });
  root.walkDecls((decl) => {
    decl.prop = prefixVariable(decl.prop);
    if (decl.value.includes("var(--")) {
      decl.value = decl.value.replace(/--[\w-]+/g, prefixVariable);
    }
  });

  let again = true;
  while (again) {
    again = false;
    root.walkAtRules((at) => {
      if (at.nodes && 0 === at.nodes.length) {
        at.remove();
        again = true;
      }
    });
  }

  return { css: root.toString(), removed };
}

// The class names a stylesheet uses, without WordPress's own.
const classNames = (css) => {
  const names = new Set();
  postcss.parse(css).walkRules((rule) => (rule.selector.match(/\.achb-[\w-]*/g) || []).forEach((name) => names.add(name.slice(1))));
  return [...names];
};

class DropUnusedCss {
  apply(compiler) {
    const { Compilation, sources } = compiler.webpack;
    compiler.hooks.thisCompilation.tap("DropUnusedCss", (compilation) => {
      compilation.hooks.processAssets.tap(
        // After CSS minification (OPTIMIZE_SIZE).
        { name: "DropUnusedCss", stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 50 },
        (assets) => {
          Object.keys(RULES).forEach((file) => {
            if (assets[file]) {
              const { css } = clean(assets[file].source().toString(), RULES[file]);
              compilation.updateAsset(file, new sources.RawSource(css));
            }
          });
        }
      );
    });
  }
}

module.exports = DropUnusedCss;
module.exports.clean = clean;
module.exports.RULES = RULES;

// node bin/drop-unused-css.js --check : every listed class must still be absent from the built JS.
if (require.main === module && process.argv.includes("--check")) {
  const fs = require("fs");
  const path = require("path");
  let bad = 0;
  Object.entries(RULES).forEach(([file, { tokens, needs = [] }]) => {
    const js = fs.readFileSync(path.join(__dirname, "..", "build", file.replace(/\.css$/, ".js")), "utf8");
    // A class of the stylesheet that the JS doesn't set. "status-", "fcPlan" and the notice status are completed at runtime.
    classNames(fs.readFileSync(path.join(__dirname, "..", "build", file), "utf8"))
      .map((name) => name.replace(/^(achb-(?:variant|status)-|achb-fcPlan(?=Pro|Free)|achb-(?=premium$)).*/, "$1"))
      .filter((name) => !js.includes(name))
      .forEach((name) => {
        console.log(`${file}: ".${name}" is not set by the JS`);
        bad++;
      });
    needs
      .filter((t) => !js.includes(t))
      .forEach((t) => {
        console.log(`${file}: "${t}" is missing in the JS; the scoped styles need it`);
        bad++;
      });
    tokens
      .filter((t) => js.includes(t))
      .forEach((t) => {
        console.log(`${file}: "${t}" is used in the JS; review the list`);
        bad++;
      });
  });
  console.log(bad ? `${bad} problem(s)` : "ok");
  process.exit(bad ? 1 : 0);
}
