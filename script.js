const API_URL = "http://localhost:3000/students";


async function getStudents() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Помилка завантаження студентів");
    const students = await res.json();
    renderStudents(students);
  } catch (error) {
    console.error(error);
    alert("Не вдалося отримати список студентів");
  }
}


function renderStudents(students) {
  const tbody = document.querySelector("#students-table tbody");
  tbody.innerHTML = "";

  students.forEach((student) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.course}</td>
      <td>${student.skills.join(", ")}</td>
      <td>${student.email}</td>
      <td>${student.isEnrolled ? "Записаний" : "Не записаний"}</td>
      <td>
        <button onclick="updateStudent(${student.id})">Оновити</button>
        <button onclick="deleteStudent(${student.id})">Видалити</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}


async function addStudent(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const age = +document.getElementById("age").value;
  const course = document.getElementById("course").value;
  const skills = document.getElementById("skills").value.split(",").map(s => s.trim());
  const email = document.getElementById("email").value;
  const isEnrolled = document.getElementById("isEnrolled").checked;

  const newStudent = { name, age, course, skills, email, isEnrolled };

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newStudent),
    });
    if (!res.ok) throw new Error("Помилка додавання студента");

    await getStudents(); 
    e.target.reset(); 
  } catch (error) {
    console.error(error);
    alert("Не вдалося додати студента");
  }
}


async function updateStudent(id) {
  const newName = prompt("Введіть нове ім'я для студента:");
  if (!newName) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName }),
    });
    if (!res.ok) throw new Error("Помилка оновлення студента");

    await getStudents();
  } catch (error) {
    console.error(error);
    alert("Не вдалося оновити студента");
  }
}


async function deleteStudent(id) {
  if (!confirm("Точно видалити цього студента?")) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Помилка видалення");

    await getStudents();
  } catch (error) {
    console.error(error);
    alert("Не вдалося видалити студента");
  }
}


document.getElementById("get-students-btn").addEventListener("click", getStudents);
document.getElementById("add-student-form").addEventListener("submit", addStudent);
