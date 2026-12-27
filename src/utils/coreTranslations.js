import { addFilter } from "@wordpress/hooks";
import { __ as wordpressText } from "@wordpress/i18n";

// The shared bpl-tools controls had no text domain before 2.1.4, so words that WordPress itself
// translates (Reset, Color, Typography…) appeared in the administrator's language. They now belong to
// this plugin's text domain; while it has no translation for a text, WordPress's own is still used.
addFilter(
  "i18n.gettext_advance-custom-html",
  "advance-custom-html/core-translations",
  (translation, text) => (translation === text ? wordpressText(text) : translation)
);
