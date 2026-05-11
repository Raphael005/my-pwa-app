import { LitElement, css, html } from 'lit';
import { property, customElement } from 'lit/decorators.js';

@customElement('hello-world')
export class HelloWorld extends LitElement {
  @property({ type: String }) name = 'World';

  static styles = css`
    :host {
      display: block;
    }

    .hello-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 16px;
      border: 2px solid var(--app-color-primary, #6200ee);
      border-radius: 8px;
      background: var(--sl-color-neutral-50, #f8f8f8);
    }

    h2 {
      margin: 0;
      font-size: 1.5rem;
      color: var(--app-color-primary, #6200ee);
    }

    p {
      margin: 0;
      color: var(--sl-color-neutral-600, #666);
      font-size: 0.9rem;
    }
  `;

  render() {
    return html`
      <div class="hello-container">
        <h2>Hello, ${this.name}!</h2>
        <p>This component is working correctly.</p>
      </div>
    `;
  }
}
