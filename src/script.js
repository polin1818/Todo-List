let isLogged = false;

const addBtn = document.getElementById("addBtn");
const signinBtn = document.getElementById("signinBtn");
const errorMsg = document.getElementById("errorMsg");
const modal = document.getElementById("modal");
const loginBtn = document.getElementById("loginBtn");
const closeModal = document.getElementById("closeModal");

addBtn.onclick = () => {
  if (!isLogged) {
    errorMsg.textContent = "Please Sign In";
    return;
  }
  errorMsg.textContent = "";
  addTask();
};

signinBtn.onclick = () => {
  modal.style.display = "flex";
};

closeModal.onclick = () => {
  modal.style.display = "none";
};

loginBtn.onclick = () => {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user.trim() === "" || pass.trim() === "") {
    alert("Veuillez remplir tous les champs !");
    return;
  }

  isLogged = true;
  modal.style.display = "none";
  signinBtn.textContent = user;
  signinBtn.style.background = "#198754";
  signinBtn.style.cursor = "default";
  signinBtn.disabled = true;
};

/* =====================
      TASK SYSTEM
===================== */
function addTask() {
  const taskText = document.getElementById("taskInput").value;
  if (taskText.trim() === "") return;

  createTaskUI(taskText, false);
  document.getElementById("taskInput").value = "";
}

function createTaskUI(text, completed) {
  const taskList = document.getElementById("taskList");

  const task = document.createElement("div");
  task.className = "task-item " + (completed ? "done" : "undone");

  const title = document.createElement("span");
  title.innerText = text;

  const btnBox = document.createElement("div");
  btnBox.className = "buttons";

  const doneBtn = document.createElement("button");
  doneBtn.className = "btn-done";
  doneBtn.innerText = "Done";

  const undoBtn = document.createElement("button");
  undoBtn.className = "btn-undo";
  undoBtn.innerText = "Undo";
  undoBtn.style.display = completed ? "inline-block" : "none";

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn-delete";
  deleteBtn.innerText = "X";

  doneBtn.onclick = () => {
    task.className = "task-item done";
    doneBtn.style.display = "none";
    undoBtn.style.display = "inline-block";
  };

  undoBtn.onclick = () => {
    task.className = "task-item undone";
    undoBtn.style.display = "none";
    doneBtn.style.display = "inline-block";
  };

  deleteBtn.onclick = () => task.remove();

  btnBox.appendChild(doneBtn);
  btnBox.appendChild(undoBtn);
  btnBox.appendChild(deleteBtn);

  task.appendChild(title);
  task.appendChild(btnBox);

  taskList.appendChild(task);
}
