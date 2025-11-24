class StudentItem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();

    this.shadowRoot.querySelector("button").addEventListener("click", () => {
      this.dispatchEvent(new CustomEvent("delete-student", {
        detail: parseInt(this.getAttribute("id")),
        bubbles: true,
        composed: true
      }));
    });
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        li {
          background:#b8e6f2;
          padding: 10px;
          margin-bottom: 8px;
          border-radius: 5px;
          display: flex;
          justify-content: space-between;
          align-items: center
        }

        button {
          padding: 6px 12px;
          border: none;
          border-radius: 20px;
          background: #62a66a; /* verde */
          color: white;
          cursor: pointer;
          font-weight: bold;
        }
        button:hover {
          background: #4e8655;
          }

      </style>

      <li>
        <span>${this.getAttribute("name")}</span>
        <button>Borrar</button>
      </li>
    `;
  }
}

customElements.define("student-item", StudentItem);