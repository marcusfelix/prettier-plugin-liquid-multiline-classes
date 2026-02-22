const liquid = require("@shopify/prettier-plugin-liquid");

/**
 * Formats class names in Liquid HTML to one class per line.
 * Correctly handles Liquid tags like {{ ... }} and {% ... %} inside class strings.
 */
function formatClassNames(text) {
  return text.replace(
    /\bclass=(['"])(.*?)\1/gs,
    (match, quote, content) => {
      // Split by Liquid tags to avoid breaking them
      const tokens = content.split(/(\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\})/);
      
      let out = tokens
        .map((token, index) => {
          if (index % 2 === 0) {
            // Standard string: replace all whitespace with newlines
            return token.trim().replace(/\s+/g, "\n");
          } else {
            // Liquid tag: keep as-is
            return token;
          }
        })
        .join("")
        .split("\n")
        .filter((t) => t.trim().length > 0)
        .join("\n");

      // Wrap in newlines to ensure "one class per line" format
      if (out.includes("\n")) {
        return `class=${quote}\n${out}\n${quote}`;
      }
      return `class=${quote}${out}${quote}`;
    }
  );
}

module.exports = {
  ...liquid,
  parsers: {
    ...liquid.parsers,
    "liquid-html": {
      ...liquid.parsers["liquid-html"],
      parse: (text, options) => {
        const modifiedText = formatClassNames(text);
        return liquid.parsers["liquid-html"].parse(modifiedText, options);
      },
    },
  },
};
