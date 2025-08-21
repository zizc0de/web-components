import { html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

import { TailwindElement } from '../../utils/tailwind.element';

import styles from './my-element.component.scss?inline';

@customElement('my-element')
export class MyElement extends TailwindElement(styles) {
  @property() name = 'World';

  render() {
    return html`<h1 class="td-text-xl title">Hai, ${this.name}</h1>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'my-element': MyElement;
  }
}
