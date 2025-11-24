class UIAlert extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  show(message) {
    const box = this.shadowRoot.querySelector(".alert");
    box.textContent = message;
    box.style.opacity = "1";

    setTimeout(() => {
      box.style.opacity = "0";
    }, 2000);
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        .alert {
          background: #62a66a;
          color: white;
          padding: 10px 15px;
          border-radius: 8px;
          margin-bottom: 15px;
          text-align: center;
          opacity: 0;
          transition: opacity .3s ease;
        }
      </style>

      <div class="alert"></div>
    `;
  }
}

customElements.define("ui-alert", UIAlert);
