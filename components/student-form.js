class StudentForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();

    const form = this.shadowRoot.querySelector("form");
    const input = this.shadowRoot.querySelector("#name");
    const errorMsg = this.shadowRoot.querySelector("#error");

    form.addEventListener("submit", e => {
      e.preventDefault();

      const name = input.value.trim();

      // Validacion 
      if (!name) {
        input.style.border = "2px solid red";
        errorMsg.textContent = "El nombre no puede estar vacío";
        errorMsg.style.display = "block";
        return;
      }

      input.style.border = "";
      errorMsg.style.display = "none";

      const newStudent = {
        id: Date.now(),
        name
      };

      this.dispatchEvent(new CustomEvent("add-student", {
        detail: newStudent,
        bubbles: true,
        composed: true
      }));

      e.target.reset();
    });
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        form { 
          background:#b8e6f2;
          padding: 20px;
          margin-bottom: 20px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 12px;   
          flex-direction: column;
        }

        input { 
          width: 100%;
          padding: 12px; 
          border-radius: 25px;
          border: 1px solid #8bb9c8;
          outline: none; 
          font-size: 16px;
        }

        button {
          padding: 10px 16px;
          border: none;
          border-radius: 20px;
          background: #62a66a;
          color: white;
          cursor: pointer;
          font-weight: bold;
        }

        .error {
          display: none;
          color: red;
          font-size: 14px;
        }
      </style>

      <form>
        <input id="name" type="text" placeholder="Nombre del estudiante">
        <span id="error" class="error"></span>
        <button>Agregar</button>
      </form>
    `;
  }
}

customElements.define("student-form", StudentForm);
