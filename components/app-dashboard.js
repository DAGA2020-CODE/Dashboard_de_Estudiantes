import "./student-form.js";
import "./student-list.js";
import "./student-stats.js";
import "./ui-alert.js";

class AppDashboard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.state = {
      students: []
    };
  }

  connectedCallback() {
    this.render();

    this.shadowRoot.addEventListener("add-student", e => {
      this.state.students.push(e.detail);
      this.update();
      this.showAlert("Estudiante agregado");
    });

    this.shadowRoot.addEventListener("delete-student", e => {
      this.state.students = this.state.students.filter(s => s.id !== e.detail);
      this.update();
      this.showAlert("Estudiante eliminado");
    });
  }

  update() {
    this.shadowRoot.querySelector("student-list").students = this.state.students;
    this.shadowRoot.querySelector("student-stats").students = this.state.students;
  }

  showAlert(msg) {
    const alert = this.shadowRoot.querySelector("ui-alert");
    alert.show(msg);
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        .container {
          max-width: 900px;
          margin: auto;
          padding: 20px;
        }
      </style>

      <div class="container">
        <h2>Dashboard de Estudiantes</h2>
        <ui-alert></ui-alert>
        <student-form></student-form>
        <student-stats></student-stats>
        <student-list></student-list>
      </div>
    `;
  }
}

customElements.define("app-dashboard", AppDashboard);

