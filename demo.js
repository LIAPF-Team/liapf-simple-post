import '@okalit/demo-components';
import './src/liapf-simple-post.js';

const demo = document.querySelector('#demo');

demo.setComponents([
  {
    name: 'LiapfSimplePost',
    tag: 'liapf-simple-post',
    description: 'A component description',
    import: () => import('./src/liapf-simple-post.js'),
    props: [
      { username: { type: String, value: 'NeoTRAN' } },
      { name: { type: String, value: 'name' } },
      { picture: { type: String, value: 'https://media1.giphy.com/media/v1.Y2lkPTZjMDliOTUyMTJ1b3U5c2Zwd3M2NjR1ZjAweWY1djk0OTE3bjZzYzk1dmR3c3ZpaCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/F8Df20x5o1ZwQ/source.gif' } },
      { 'default-value': { type: String, value: '' } }
    ],
    slots: [],
    events: ['on:change', 'on:blur', 'on:open:gifs', 'on:open:emojis'],
    channels: [],
  },
]);
