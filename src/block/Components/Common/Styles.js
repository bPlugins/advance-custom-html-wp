import React from 'react';
import { sanitizeCSSValue } from '../../../../../bpl-tools/utils/common';
import { getTypoCSS, isValidCSS } from '../../../../../bpl-tools/utils/getCSS';

// Block attributes are cleaned here, where they are printed; the saved block is never changed. A valid
// value stays exactly as it is. A bad one becomes empty, so the browser skips that single declaration.

// An id for a selector and an id attribute: letters, digits, - and _ only.
export const cssId = (value) => String(value ?? '').replace(/[^A-Za-z0-9_-]/g, '');

// A number, as a number or as numeric text.
const cssNumber = (value) => (['number', 'string'].includes(typeof value) && '' !== value && Number.isFinite(Number(value)) ? String(value) : '');

// Brackets that close in the right order, no quote and no comment: the value can't run into the next rule.
const isClosed = (value) => {
  const open = [];
  for (const char of value) {
    if ("(" === char || "[" === char) {
      open.push(char);
    } else if ((")" === char && "(" !== open.pop()) || ("]" === char && "[" !== open.pop())) {
      return false;
    }
  }
  return !open.length && !/["']|\/\*|\*\//.test(value);
};

// A colour, a size or a border part.
export const cssValue = (value) => {
  const clean = sanitizeCSSValue(value);

  return isClosed(clean) ? clean : '';
};

// The same check for the parts of an object: numbers stay numbers, a bad text is left out, and a text is always passed
// on in its cleaned form (the saved one could hide an address behind CSS escapes).
const cssParts = (parts) => Object.fromEntries(Object.entries(parts ?? {}).map(([key, value]) => {
  if (value && 'object' === typeof value) {
    return [key, cssParts(value)];
  }
  return [key, value && 'string' === typeof value ? cssValue(value) || undefined : value];
}));

// Font settings. The font name is printed between quotes, and getTypoCSS() removes any quote in it.
const cssTypo = (typo) => (typo ? { ...cssParts(typo), fontFamily: typo.fontFamily } : typo);

// The border for the border setting: its colour button prints the colour as a background.
export const cssBorderValue = (border) => (border && 'object' === typeof border ? cssParts(border) : border);

const cssBorder = (border) => `${cssValue(border?.width)} ${cssValue(border?.style)} ${cssValue(border?.color)}`;

const Styles = ({ attributes }) => {
  const { options, headingStyles, btnStyle, mainEditor, fontSize, uniqueId, alignment } = attributes;
  const { copyBtnPosition, width } = mainEditor;
  const borderRadius = cssNumber(mainEditor.borderRadius);
  const border = cssBorder(mainEditor.border);
  const { displayHeading, displayCopyButton } = options;
  const titleTypo = cssTypo(headingStyles.titleTypo);
  const btnTypo = cssTypo(btnStyle.typo);

  const mainWrapper = `#achb-wrapper-${cssId(uniqueId)}`;
  const codeEditor = `${mainWrapper} .achb-code-editor`;
  const heading = `${mainWrapper} .achb-heading`;
  const copyBtn = `${heading} .achb-copy-btn`;
  const copyBtnIcon = `${heading} .achb-copy-btn-icon`;


  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          ${getTypoCSS("", titleTypo)?.googleFontLink}
  	      ${getTypoCSS(`${heading} p`, titleTypo)?.styles}

		      ${getTypoCSS("", btnTypo)?.googleFontLink}
  	      ${getTypoCSS(`${copyBtn}`, btnTypo)?.styles}


          ${mainWrapper} {
            ${isValidCSS("width", cssValue(width))}
            ${alignment === 'center' ? 'margin: 0 auto;' : ''}
            ${alignment === 'left' ? 'margin-left: 0; margin-right: auto;' : ''}
            ${alignment === 'right' ? 'margin-left: auto; margin-right: 0;' : ''}
            position: relative;
          }
			    ${codeEditor} .cm-editor {
            font-size: ${cssNumber(fontSize)}px;
            border-radius: ${displayHeading ? `0 0 ${borderRadius}px ${borderRadius}px` : `${borderRadius}px`};
            border: ${border};
            ${displayHeading && "border-top: none"}
          }
          ${codeEditor} .cm-editor.cm-focused {
            outline: none;
          }
          ${codeEditor} .cm-editor .cm-scroller {
            border-radius: ${displayHeading ? `0 0 ${borderRadius}px ${borderRadius}px` : `${borderRadius}px`};
          }
          ${codeEditor} .cm-editor .cm-scroller::-webkit-scrollbar {
            display: none;
          }
          ${codeEditor} .cm-editor .cm-scroller .cm-content {
            padding: 15px 0;
          }

          ${copyBtnIcon} {
            cursor: pointer;
            ${isValidCSS("color", cssValue(btnStyle.copyBtnIconColor))}
            font-size: ${cssNumber(btnStyle.copyBtnIconSize)}px;
            position: ${displayHeading ? "static" : "absolute"};
            ${copyBtnPosition === "topright" && !displayHeading ? "top: 20px; right: 20px" : "bottom: 20px; right: 20px"};
            z-index: 5000;
            display: ${displayCopyButton ? "flex" : "none"};
            margin-right: ${displayHeading ? "10px" : "0"};
          }
          ${copyBtn} {
            cursor: pointer;
            display: ${displayCopyButton ? "block" : "none"};
            position: ${displayHeading ? "static" : "absolute"};
            ${copyBtnPosition === "topright" && !displayHeading ? "top: 20px; right: 20px" : "bottom: 20px; right: 20px"};
            background-color: ${cssValue(btnStyle.backgroundColor)};
            color: ${cssValue(btnStyle.textColor)};
            margin-right: ${displayHeading ? "5px" : "0"};
            border: none;
          }
          ${heading}{
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: ${displayHeading ? "5px 0 5px 20px" : "0"};
            background-color: ${cssValue(headingStyles.backgroundColor)};
            border-radius: ${borderRadius}px ${borderRadius}px 0 0;
            ${displayHeading && `
              border-top: ${border};
              border-left: ${border};
              border-right: ${border};
            `}
          }
          ${heading} p {
            display: ${displayHeading ? "flex" : "none"};
            color: ${cssValue(headingStyles.titleColor)};
            margin: 0;
          }

      `.replace(/\s+/g, " "),
        }}
      />
    </>
  );
};
export default Styles;