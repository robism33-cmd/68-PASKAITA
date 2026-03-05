const input = document.getElementById("todo-input");
const button = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

function getTodos() {
  const raw = localStorage.getItem("todos");
  return raw ? JSON.parse(raw) : [];
}

function saveTodos(todos) {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function addTodo(value) {
  const text = value.trim();
  if (!text) return;

  const todos = getTodos();
  todos.push(text);
  saveTodos(todos);

  input.value = "";
  renderTodos();
}

function deleteTodo(index) {
  const todos = getTodos();
  todos.splice(index, 1);
  saveTodos(todos);
  renderTodos();
}

function renderTodos() {
  const todos = getTodos();
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = "todo-item";

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = todo;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "todo-delete";
    deleteBtn.textContent = "Delete";
    // Cypress selektorius
    deleteBtn.setAttribute("data-cy", "deleteBtn");

    deleteBtn.addEventListener("click", () => {
      deleteTodo(index);
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

// Add paspaudus
button.addEventListener("click", () => addTodo(input.value));

// Add paspaudus Enter
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTodo(input.value);
});

// Pirmas užkrovimas
renderTodos();
