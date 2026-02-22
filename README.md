# prettier-plugin-liquid-multiline-classes

A Prettier plugin that formats Shopify Liquid `class` attributes so that each class is placed on a new line.

## Features

- Works exclusively with **Liquid (Shopify)** templates.
- Splits classes by whitespace and places them on separate lines.
- Correctly handles Liquid tags (`{{ ... }}` and `{% ... %}`) inside class strings.
- Compatible with Prettier 3.

## Installation

```bash
npm install --save-dev prettier-plugin-liquid-multiline-classes
```

## Usage

Add it to your `.prettierrc`:

```json
{
  "plugins": ["prettier-plugin-liquid-multiline-classes"]
}
```

## Example

### Before:
```html
<div class="bg-blue-500 text-white p-4 rounded shadow-lg">...</div>
```

### After:
```html
<div class="
bg-blue-500
text-white
p-4
rounded
shadow-lg
">...</div>
```

## License

MIT
