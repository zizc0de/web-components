import { LitElement, unsafeCSS } from 'lit';

import styles from './tailwind.global.css?inline';

const tailwindElement = unsafeCSS(styles);

export const TailwindElement = (style = {}) =>
  class extends LitElement {
    static styles = [tailwindElement, unsafeCSS(style)];
  };
