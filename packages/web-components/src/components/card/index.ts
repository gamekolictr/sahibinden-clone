export interface CardProps {
  title: string;
  description?: string;
  imageUrl?: string;
  footer?: string;
}

export class Card extends HTMLElement {
  private title: string = '';
  private description: string = '';
  private imageUrl?: string;
  private footer: string = '';

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  set props(props: Partial<CardProps>) {
    if (props.title !== undefined) this.title = props.title;
    if (props.description !== undefined) this.description = props.description;
    if (props.imageUrl !== undefined) this.imageUrl = props.imageUrl;
    if (props.footer !== undefined) this.footer = props.footer;
    this.render();
  }

  private render() {
    const styles = `
      <style>
        :host { display: block; }
        .card {
          background: white;
          border-radius: 0.5rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          transition: box-shadow 0.2s ease;
        }
        .card:hover { box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
        .card-image { width: 100%; height: 200px; object-fit: cover; background-color: #f3f4f6; }
        .card-content { padding: 1rem; }
        .card-title { margin: 0 0 0.5rem 0; font-size: 1.25rem; font-weight: 600; color: #1f2937; }
        .card-description { margin: 0 0 1rem 0; font-size: 0.875rem; color: #6b7280; line-height: 1.5; }
        .card-footer { padding-top: 0.5rem; border-top: 1px solid #e5e7eb; font-size: 0.875rem; color: #6b7280; }
      </style>
    `;

    let imageHtml = '';
    if (this.imageUrl) {
      imageHtml = `<img src="${this.imageUrl}" alt="${this.title}" class="card-image">`;
    }

    const html = `
      ${styles}
      <div class="card">
        ${imageHtml}
        <div class="card-content">
          <h3 class="card-title">${this.title}</h3>
          ${this.description ? `<p class="card-description">${this.description}</p>` : ''}
          ${this.footer ? `<div class="card-footer">${this.footer}</div>` : ''}
        </div>
      </div>
    `;

    if (this.shadowRoot) {
      this.shadowRoot.innerHTML = html;
    }
  }
}

customElements.define('sb-card', Card);
