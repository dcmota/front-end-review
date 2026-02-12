/**
 * CustomSearchBar - A Web Component for search functionality
 *
 * A custom HTML element that provides a search input interface with
 * result display capabilities. Extends HTMLElement and uses Shadow DOM
 * for style encapsulation.
 *
 * @extends HTMLElement
 * @example
 * <custom-search-bar></custom-search-bar>
 */
class CustomSearchBar extends HTMLElement {
  /**
   * Creates a new CustomSearchBar instance
   * Initializes Shadow DOM and internal state
   */
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.searchHistory = [];
  }

  /**
   * Lifecycle callback invoked when element is inserted into the DOM
   * Triggers initial render and event listener setup
   */
  connectedCallback() {
    this.render();
    this.setupEventListeners();
  }

  /**
   * Attaches event listeners to interactive elements
   * Sets up click handlers for submit button and keyboard handlers for input
   * @private
   */
  setupEventListeners() {
    const submitBtn = this.shadowRoot.querySelector("#submit-btn");
    const inputElement = this.shadowRoot.querySelector("#search-input");

    submitBtn.onclick = () => this.handleSubmit();

    inputElement.onkeydown = (e) => {
      if (e.key === "Enter" && e.keyCode === 13) {
        this.handleSubmit();
      }
    };
  }

  /**
   * Renders the component's template into Shadow DOM
   * Includes styling and HTML structure for search UI
   * @private
   */
  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          --primary-color: #667eea;
          --primary-dark: #5568d3;
          --border-color: #ddd;
          --text-color: #333;
          --focus-color: #764ba2;
        }

        .search-wrapper {
          display: flex;
          gap: 8px;
          width: 100%;
        }

        input {
          flex: 1;
          padding: 12px 16px;
          border: 2px solid var(--border-color);
          border-radius: 4px;
          font-size: 16px;
          transition: border-color 0.2s ease;
          color: var(--text-color);
        }

        input:focus {
          outline: none;
          border-color: var(--primary-color);
        }

        button {
          padding: 12px 24px;
          background-color: var(--primary-color);
          color: white;
          border: none;
          border-radius: 4px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        button:hover {
          background-color: var(--primary-dark);
        }

        button:active {
          transform: scale(0.98);
        }

        .result {
          margin-top: 20px;
          padding: 16px;
          background-color: #f5f5f5;
          border-radius: 4px;
          color: var(--text-color);
          display: none;
        }

        .result.visible {
          display: block;
        }

        .result.error {
          background-color: #ffe6e6;
          color: #c00;
          border-left: 4px solid #c00;
        }

        .result.loading {
          opacity: 0.6;
          pointer-events: none;
        }
      </style>

      <div class="search-wrapper">
        <input 
          type="text" 
          id="search-input" 
          placeholder="Enter search term..."
          autocomplete="off">
        <button id="submit-btn">Search</button>
      </div>
      <div id="result" class="result"></div>
    `;
  }

  /**
   * Handles search form submission
   * Retrieves search input value, displays results, and clears input after delay
   * @private
   */
  handleSubmit() {
    const inputElement = this.shadowRoot.querySelector("#search-input");
    const resultElement = this.shadowRoot.querySelector("#result");
    const searchTerm = inputElement.value.trim();

    if (!inputElement || !resultElement) {
      console.error("DOM elements not found");
      return;
    }

    if (searchTerm.length === 0) {
      return;
    }

    const x = `You searched for: "${searchTerm}"`;

    resultElement.textContent = x;
    resultElement.classList.add("visible");
    resultElement.classList.remove("error", "loading");

    setTimeout(() => {
      inputElement.value = "";
      resultElement.classList.remove("visible");
    }, 2000);
  }
}

// Register the custom element
customElements.define("custom-search-bar", CustomSearchBar);
