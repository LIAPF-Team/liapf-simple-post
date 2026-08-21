# LiapfSimplePost

A component description

## Installation

```bash
okalit add liapf-simple-post --registry github.com/LIAPF-Team/liapf-simple-post
```

Or manually copy to your project:

```bash
# The component will be installed in src/catalogs/liapf-simple-post/
```

## Usage

```js
import '@catalogs/liapf-simple-post/liapf-simple-post.js';
```

```html
<liapf-simple-post
  username="NeoTRAN"
  name="name"
  picture="https://media1.giphy.com/media/v1.Y2lkPTZjMDliOTUyMTJ1b3U5c2Zwd3M2NjR1ZjAweWY1djk0OTE3bjZzYzk1dmR3c3ZpaCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/F8Df20x5o1ZwQ/source.gif"
  default-value=""
  @on:change="${handler}"
  @on:blur="${handler}"
  @on:open:gifs="${handler}"
  @on:open:emojis="${handler}"
></liapf-simple-post>
```

## Props

| Name | Type | Default |
|------|------|---------|
| `username` | `String` | `"NeoTRAN"` |
| `name` | `String` | `"name"` |
| `picture` | `String` | `"https://media1.giphy.com/media/v1.Y2lkPTZjMDliOTUyMTJ1b3U5c2Zwd3M2NjR1ZjAweWY1djk0OTE3bjZzYzk1dmR3c3ZpaCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/F8Df20x5o1ZwQ/source.gif"` |
| `default-value` | `String` | `""` |

## Events

| Name |
|------|
| `on:change` |
| `on:blur` |
| `on:open:gifs` |
| `on:open:emojis` |

## License

MIT
