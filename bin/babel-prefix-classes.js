/**
 * babel-prefix-classes.js — babel plugin used by babel.config.js.
 *
 * The shared bpl-tools parts (checked out next to this plugin; never edited) use short class names such as
 * "card", "active" or "mt20", which other plugins and themes use too. This gives every class name that has
 * no prefix of its own the prefix "achb-" at build time: here in the JavaScript, and in
 * bin/drop-unused-css.js (same rule, `prefixClass`) in the stylesheets. The CSS variables are treated the same way.
 *
 * It reads only what ends up as a class name: className / activeClass / contentClassName attributes, props and
 * default values, and variables called `cls`. Names that belong to WordPress or CodeMirror stay as they are.
 *
 * It also leaves out two shared parts this plugin never uses (`dead` below).
 */
const KEEP = /^(achb|bPl|bpl|cm-|css-|components-|block-|editor-|edit-|wp-|dashicon|is-|has-)/;
const PREFIX = "achb-";

const prefixClass = (name) => (KEEP.test(name) ? name : PREFIX + name);
const prefixVariable = (name) => name.replace(/^--(?:bpl-dashboard-|accent$)/, (m) => (m === "--accent" ? "--achb-accent" : "--achb-dashboard-"));

const NAMES = ["className", "activeClass", "contentClassName", "cls"];
// Variables that hold a bare class name.
const BARE = ["status"];
const dead = { method: "sanitizeFile", icon: "keyIcon" };

const plugin = ({ types: t }) => {
  // `open`: the text starts a new class name (it doesn't continue the one before it).
  const text = (value, open) => value.replace(/\S+/g, (token, at) => (0 === at && !open ? token : prefixClass(token)));

  const visit = (node, open = true) => {
    if (!node || node.achbDone) {
      return;
    }
    if (t.isStringLiteral(node)) {
      node.achbDone = true;
      node.value = text(node.value, open);
      delete node.extra;
    } else if (t.isJSXExpressionContainer(node)) {
      visit(node.expression);
    } else if (t.isConditionalExpression(node)) {
      visit(node.consequent, open);
      visit(node.alternate, open);
    } else if (t.isLogicalExpression(node)) {
      if ("&&" !== node.operator) {
        visit(node.left, open);
      }
      visit(node.right, open);
    } else if (t.isTemplateLiteral(node)) {
      node.achbDone = true;
      let starts = open;
      node.quasis.forEach((quasi, i) => {
        let value = text(quasi.value.cooked, starts);
        starts = "" === value ? starts : /\s$/.test(value);
        const next = node.expressions[i];
        if (next) {
          if (starts && t.isIdentifier(next) && BARE.includes(next.name)) {
            value += PREFIX;
          }
          visit(next, starts);
          starts = false;
        }
        quasi.value = { raw: value, cooked: value };
      });
    }
  };

  const ours = (state) => !/[\\/]node_modules[\\/]/.test(state.filename || "");
  const named = (node) => NAMES.includes(node?.name ?? node?.value);

  return {
    name: "achb-prefix-classes",
    visitor: {
      JSXAttribute(path, state) {
        if (ours(state) && named(path.node.name)) {
          visit(path.node.value);
        }
      },
      ObjectProperty(path, state) {
        if (!ours(state)) {
          return;
        }
        const { key, value } = path.node;
        if (named(key) && !path.parentPath.isObjectPattern()) {
          visit(value);
        }
        if (t.isStringLiteral(key) && key.value.startsWith("--")) {
          path.node.key = t.stringLiteral(prefixVariable(key.value));
        }
      },
      AssignmentPattern(path, state) {
        if (ours(state) && named(path.node.left)) {
          visit(path.node.right);
        }
      },
      VariableDeclarator(path, state) {
        if (ours(state) && "cls" === path.node.id.name) {
          visit(path.node.init);
        }
      },
      ClassMethod(path, state) {
        if (ours(state) && dead.method === path.node.key.name) {
          path.remove();
        }
      },
      ExportNamedDeclaration(path, state) {
        if (ours(state) && dead.icon === path.node.declaration?.declarations?.[0]?.id?.name) {
          path.remove();
        }
      },
    },
  };
};

module.exports = plugin;
module.exports.prefixClass = prefixClass;
module.exports.prefixVariable = prefixVariable;
