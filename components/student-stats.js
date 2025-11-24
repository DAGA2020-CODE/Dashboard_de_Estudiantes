class StudentStats extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.students = [];
  }

  set students(value) {
    this._students = value;
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        .card {
          background: #b8e6f2;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 20px;
          text-align: center;
        }
      </style>

      <div class="card">
        <h3>Estadísticas</h3>
        <p>Total estudiantes: <strong>${this._students.length}</strong></p>
      </div>
    `;
  }
}

customElements.define("student-stats", StudentStats);