const studentForm = document.querySelector("#student-form");
const nameInput = document.querySelector("#student-name");
const departmentInput = document.querySelector("#department");
const studentList = document.querySelector("#student-list");
const emptyMessage = document.querySelector("#empty-message");

studentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const studentName = nameInput.value.trim();
  const department = departmentInput.value.trim();

  if (!studentName || !department) {
    return;
  }

  const studentItem = document.createElement("li");
  studentItem.className = "student-item";

  const name = document.createElement("strong");
  name.textContent = studentName;

  const departmentDetails = document.createElement("span");
  departmentDetails.textContent = `Department: ${department}`;

  studentItem.append(name, departmentDetails);
  studentList.append(studentItem);
  emptyMessage.hidden = true;
  studentForm.reset();
  nameInput.focus();
});
