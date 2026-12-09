// Student Management System — demo data is stored in this browser only.
const STORAGE_KEY = "csc317-student-records";
const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");
const formMessage = document.getElementById("formMessage");

let students = loadStudents();

function loadStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveStudents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function renderStudents() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = students.filter(student =>
    [student.name, student.regNo, student.department, student.gender]
      .some(value => value.toLowerCase().includes(term))
  );

  table.innerHTML = filtered.map(student => `
    <tr>
      <td>${escapeHTML(student.name)}</td>
      <td>${escapeHTML(student.regNo)}</td>
      <td>${escapeHTML(student.department)}</td>
      <td>${escapeHTML(student.gender)}</td>
      <td><button class="delete" data-id="${escapeHTML(student.id)}" type="button">Delete</button></td>
    </tr>
  `).join("");

  emptyMessage.hidden = filtered.length > 0;
  emptyMessage.textContent = students.length === 0
    ? "No students added yet. Use the form above to add a record."
    : "No matching student records found.";

  document.getElementById("totalCount").textContent = students.length;
  document.getElementById("maleCount").textContent = students.filter(s => s.gender === "Male").length;
  document.getElementById("femaleCount").textContent = students.filter(s => s.gender === "Female").length;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("fullName").value.trim();
  const regNo = document.getElementById("regNo").value.trim();
  const department = document.getElementById("department").value.trim();
  const gender = document.getElementById("gender").value;

  if (!name || !regNo || !department || !gender) {
    formMessage.textContent = "Please complete every field.";
    return;
  }
  if (students.some(student => student.regNo.toLowerCase() === regNo.toLowerCase())) {
    formMessage.textContent = "That registration number already exists.";
    return;
  }

  students.push({ id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, name, regNo, department, gender });
  saveStudents();
  form.reset();
  formMessage.textContent = "Student added successfully.";
  renderStudents();
});

table.addEventListener("click", event => {
  const button = event.target.closest("button[data-id]");
  if (!button) return;
  students = students.filter(student => student.id !== button.dataset.id);
  saveStudents();
  formMessage.textContent = "Student record deleted.";
  renderStudents();
});

searchInput.addEventListener("input", renderStudents);
renderStudents();
