import { addFilter } from "@wordpress/hooks";
import { getLocaleData } from "@wordpress/i18n";

// The shared bpl-tools controls had no text domain before 2.1.4, so words that WordPress itself
// translates (Reset, Color, Typography…) appeared in the administrator's language. They now belong to
// this plugin's text domain; while it has no translation for a text, WordPress's own is still used (read from
// the translations WordPress has loaded).
addFilter(
  "i18n.gettext_advance-custom-html",
  "advance-custom-html/core-translations",
  (translation, text) => (translation === text ? getLocaleData()?.[text]?.[0] || text : translation)
);
