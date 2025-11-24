import "./student-item.js";

class StudentList extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.students = [];
  }

  set students(value) {
    this._students = value;
    this.render();
  }

  get students() {
    return this._students;
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        ul { list-style: none; padding: 0; }
      </style>

      <ul>
        ${this.students.map(s => `
          <student-item id="${s.id}" name="${s.name}"></student-item>
        `).join("")}
      </ul>
    `;
  }
}

customElements.define("student-list", StudentList);