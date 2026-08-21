import { Okalit, defineElement, html } from "@okalit/core";

import styles from "./liapf-simple-post.css?inline";

import '@catalogs/liapf-text-area/liapf-text-area.js';
import '@catalogs/liapf-user-bubble/liapf-user-bubble.js';
import '@catalogs/liapf-simple-button/liapf-simple-button.js';

@defineElement({
  tag: "liapf-simple-post",
  styles: [styles],
  props: [
    { username: { type: String, value: '' } },
    { picture: { type: String, value: '' } },
    { defaultValue: { type: String, value: '' } },
    { name: { type: String, value: '' } }
  ],
})
export class LiapfSimplePost extends Okalit {

  onChange(payload) {
    this.output('on:change', payload.detail);
  }

  onBlur() {
    this.output('on:blur');
  }

  onOpenGifs() {
    this.output('on:open:gifs');
  }

  onOpenEmojis() {
    this.output('on:open:emojis');
  }

  render() {
    return html`
      <div class="liapf-simple-post">
      
        <section class="profile">
          <liapf-user-bubble url="${this.picture.value}"></liapf-user-bubble>
          <span>${this.username.value}</span>
        </section>

        <liapf-text-area
          value="${this.defaultValue.value}"
          name="${this.name.value}"
          label="Write your post"
          limit="200"
          @on:change="${this.onChange}"
          @on:blur="${this.onBlur}"
        ></liapf-text-area>

        <section class="actions">
          <liapf-simple-button
            outline
            variant="white"
            style-button="min-width: 0px;"
            @on:click="${this.onOpenGifs}"
          >Gifs</liapf-simple-button>

          <liapf-simple-button
            outline
            variant="white"
            style-button="min-width: 0px;"
            @on:click="${this.onOpenEmojis}"
          >😀</liapf-simple-button>
        </section>
      </div>
    `;
  }
}
