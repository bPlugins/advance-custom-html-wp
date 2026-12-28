const path = require("path");
const defaultConfig = require("@wordpress/scripts/config/webpack.config");
const ESLintPlugin = require("eslint-webpack-plugin");
const DependencyExtraction = require("@wordpress/dependency-extraction-webpack-plugin");
// Removes the bpl-tools CSS this plugin never uses, and keeps the rest inside its own panels.
const DropUnusedCss = require("./bin/drop-unused-css");

// The generated *.asset.php files run only inside WordPress, like every other PHP file of the plugin.
class GuardAssetFiles {
  apply(compiler) {
    const { Compilation, sources } = compiler.webpack;
    compiler.hooks.thisCompilation.tap("GuardAssetFiles", (compilation) => {
      compilation.hooks.processAssets.tap(
        // After @wordpress/dependency-extraction-webpack-plugin has written them.
        { name: "GuardAssetFiles", stage: Compilation.PROCESS_ASSETS_STAGE_REPORT },
        (assets) => {
          Object.keys(assets).filter((file) => file.endsWith(".asset.php")).forEach((file) => {
            const php = assets[file].source().toString();
            if (!php.startsWith("<?php return ")) {
              throw new Error(`${file}: unexpected content`);
            }
            compilation.updateAsset(file, new sources.RawSource(php.replace("<?php return ", "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } return ")));
          });
        }
      );
    });
  }
}

const plugins = defaultConfig.plugins.filter((p) => {
  if (
    Object.values(p).length === 2 &&
    Object.values(p)?.[1]["filename"] &&
    Object.values(p)?.[1]["filename"] === "[name]-rtl.css"
  ) {
    return false;
  }
  return true;
}).map((p) =>
  // React's JSX helper comes from WordPress (script "react-jsx-runtime", WordPress 6.6 or newer), so it
  // always fits WordPress's own React version. Everything else keeps the default handling.
  p.constructor.name === "DependencyExtractionWebpackPlugin"
    ? new DependencyExtraction({
        requestToExternal: (request) => (request === "react/jsx-runtime" ? "ReactJSXRuntime" : undefined),
        requestToHandle: (request) => (request === "react/jsx-runtime" ? "react-jsx-runtime" : undefined),
      })
    : p
);

module.exports = {
  ...defaultConfig,
  // Files imported from ../bpl-tools find their packages in this plugin's node_modules, so `npm ci`
  // here is all a rebuild needs (see readme.txt "Source Code").
  resolve: {
    ...defaultConfig.resolve,
    modules: [path.resolve(__dirname, "node_modules"), "node_modules"],
  },
  module: {
    ...defaultConfig.module,
    rules: [
      ...defaultConfig.module.rules,
      // Mark ONLY the bpl-tools Components barrel (index.js) side-effect-free, so webpack drops the
      // components this plugin never uses. Without it the barrel pulls in IconLibrary, whose icon sets
      // are emitted as ~3 MB of bpl-icons-*.js chunks that nothing here loads. The barrel's own
      // `import './style.scss'` is re-added in src/block/index.js so the shared panel styles stay.
      { test: /[\\/]bpl-tools[\\/]Components[\\/]index\.js$/, sideEffects: false },
    ],
  },
  entry: {
    ...defaultConfig.entry(),
    "admin-dashboard": "./src/admin/admin.js",
  },
  plugins: [...plugins, new ESLintPlugin(), new DropUnusedCss(), new GuardAssetFiles()],
  optimization: {},
};
