export interface ModalProps {
  title: string;
  isOpen: boolean;
  onClose?: () => void;
}

export class Modal extends HTMLElement {
  private title: string = '';
  private isOpen: boolean = false;
  private onClose?: () => void;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  set props(props: Partial<ModalProps>) {
    if (props.title !== undefined) this.title = props.title;
    if (props.isOpen !== undefined) this.isOpen = props.isOpen;
    if (props.onClose !== undefined) this.onClose = props.onClose;
    this.render();
  }

  private render() {
    const styles = `
      <style>
        :host { display: block; }
        .modal-backdrop {
          display: ${this.isOpen ? 'flex' : 'none'};
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }
        .modal-content {
          background: white;
          border-radius: 0.5rem;
          box-shadow: 0 20px 25px rgba(0, 0, 0, 0.15);
          max-width: 500px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
        }
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid #e5e7eb;
        }
        .modal-title { margin: 0; font-size: 1.5rem; font-weight: 600; color: #1f2937; }
        .modal-close { background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #6b7280; padding: 0; }
        .modal-close:hover { color: #1f2937; }
        .modal-body { padding: 1.5rem; }
      </style>
    `;

    const html = `
      ${styles}
      <div class="modal-backdrop">
        <div class="modal-content">
          <div class="modal-header">
            <h2 class="modal-title">${this.title}</h2>
            <button class="modal-close" aria-label="Close modal">×</button>
          </div>
          <div class="modal-body">
            <slot></slot>
          </div>
        </div>
      </div>
    `;

    if (this.shadowRoot) {
      this.shadowRoot.innerHTML = html;
      const closeButton = this.shadowRoot.querySelector('.modal-close');
      const backdrop = this.shadowRoot.querySelector('.modal-backdrop');
      if (closeButton) closeButton.addEventListener('click', () => this.onClose?.());
      if (backdrop) {
        backdrop.addEventListener('click', (e) => {
          if (e.target === backdrop) this.onClose?.();
        });
      }
    }
  }
}

customElements.define('sb-modal', Modal);
