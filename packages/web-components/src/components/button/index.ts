export interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export class Button extends HTMLElement {
  private label: string = '';
  private variant: 'primary' | 'secondary' | 'danger' = 'primary';
  private disabled: boolean = false;
  private onClick?: () => void;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  set props(props: Partial<ButtonProps>) {
    if (props.label !== undefined) this.label = props.label;
    if (props.variant !== undefined) this.variant = props.variant;
    if (props.disabled !== undefined) this.disabled = props.disabled;
    if (props.onClick !== undefined) this.onClick = props.onClick;
    this.render();
  }

  private render() {
    const styles = `
      <style>
        :host { display: inline-block; }
        button {
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 0.375rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 1rem;
        }
        button:disabled { opacity: 0.5; cursor: not-allowed; }
        .primary { background-color: #3b82f6; color: white; }
        .primary:hover:not(:disabled) { background-color: #2563eb; }
        .secondary { background-color: #6b7280; color: white; }
        .secondary:hover:not(:disabled) { background-color: #4b5563; }
        .danger { background-color: #ef4444; color: white; }
        .danger:hover:not(:disabled) { background-color: #dc2626; }
      </style>
    `;

    const html = `
      ${styles}
      <button class="${this.variant}" ${this.disabled ? 'disabled' : ''}>
        ${this.label}
      </button>
    `;

    if (this.shadowRoot) {
      this.shadowRoot.innerHTML = html;
      const button = this.shadowRoot.querySelector('button');
      if (button) {
        button.addEventListener('click', () => this.onClick?.());
      }
    }
  }
}

customElements.define('sb-button', Button);
