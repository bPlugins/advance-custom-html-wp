const defaultConfig = require("@wordpress/scripts/config/webpack.config");
const ESLintPlugin = require("eslint-webpack-plugin");

const plugins = defaultConfig.plugins.filter((p) => {
  if (
    Object.values(p).length === 2 &&
    Object.values(p)?.[1]["filename"] &&
    Object.values(p)?.[1]["filename"] === "[name]-rtl.css"
  ) {
    return false;
  }
  return true;
});

module.exports = {
  ...defaultConfig,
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
  plugins: [...plugins, new ESLintPlugin()],
  optimization: {},
};
