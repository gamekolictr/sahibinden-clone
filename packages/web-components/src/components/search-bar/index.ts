export interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  value?: string;
}

export class SearchBar extends HTMLElement {
  private placeholder: string = 'Arama yapın...';
  private onSearch?: (query: string) => void;
  private value: string = '';

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  set props(props: Partial<SearchBarProps>) {
    if (props.placeholder !== undefined) this.placeholder = props.placeholder;
    if (props.onSearch !== undefined) this.onSearch = props.onSearch;
    if (props.value !== undefined) this.value = props.value;
    this.render();
  }

  private render() {
    const styles = `
      <style>
        :host { display: block; }
        .search-container { display: flex; gap: 0.5rem; }
        input {
          flex: 1;
          padding: 0.75rem 1rem;
          border: 1px solid #d1d5db;
          border-radius: 0.375rem;
          font-size: 1rem;
          transition: border-color 0.2s ease;
        }
        input:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }
        button {
          padding: 0.75rem 1.5rem;
          background-color: #3b82f6;
          color: white;
          border: none;
          border-radius: 0.375rem;
          cursor: pointer;
          font-weight: 500;
          transition: background-color 0.2s ease;
        }
        button:hover { background-color: #2563eb; }
      </style>
    `;

    const html = `
      ${styles}
      <div class="search-container">
        <input type="text" placeholder="${this.placeholder}" value="${this.value}" class="search-input"/>
        <button class="search-button">Ara</button>
      </div>
    `;

    if (this.shadowRoot) {
      this.shadowRoot.innerHTML = html;
      const input = this.shadowRoot.querySelector('.search-input') as HTMLInputElement;
      const button = this.shadowRoot.querySelector('.search-button') as HTMLButtonElement;
      if (input && button) {
        button.addEventListener('click', () => this.onSearch?.(input.value));
        input.addEventListener('keypress', (e) => {
          if (e.key === 'Enter') this.onSearch?.(input.value);
        });
      }
    }
  }
}

customElements.define('sb-search-bar', SearchBar);
