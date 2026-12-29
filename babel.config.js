// Same as @wordpress/scripts' default, plus bpl-tools' text-domain plugin: the __() calls in bpl-tools
// have no text domain of their own, so they get 'advance-custom-html' at build time and this plugin's
// translations apply. The plugin's own src/ is left alone.
// babel-prefix-classes gives the class names without a prefix the prefix "achb-".
module.exports = {
  presets: ["@wordpress/babel-preset-default"],
  plugins: [["../bpl-tools/i18n/babel-plugin-text-domain", { domain: "advance-custom-html" }], "./bin/babel-prefix-classes"],
};
