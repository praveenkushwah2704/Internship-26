const contactForm = document.getElementById("contactForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const message = document.getElementById("message");
const formSuccess = document.getElementById("formSuccess");

const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

const showError = (input, errorId, messageText) => {
  const errorElement = document.getElementById(errorId);
  input.classList.add("invalid");
  errorElement.textContent = messageText;
};

const clearError = (input, errorId) => {
  const errorElement = document.getElementById(errorId);
  input.classList.remove("invalid");
  errorElement.textContent = "";
};

const isValidEmail = (value) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  let isValid = true;
  formSuccess.textContent = "";

  if (fullName.value.trim() === "") {
    showError(fullName, "nameError", "Full name is required.");
    isValid = false;
  } else {
    clearError(fullName, "nameError");
  }

  if (email.value.trim() === "") {
    showError(email, "emailError", "Email address is required.");
    isValid = false;
  } else if (!isValidEmail(email.value.trim())) {
    showError(email, "emailError", "Enter a valid email address.");
    isValid = false;
  } else {
    clearError(email, "emailError");
  }

  if (message.value.trim() === "") {
    showError(message, "messageError", "Message is required.");
    isValid = false;
  } else {
    clearError(message, "messageError");
  }

  if (isValid) {
    formSuccess.textContent = "Form submitted successfully!";
    contactForm.reset();
  }
});

const createTask = (taskText) => {
  const listItem = document.createElement("li");
  const textSpan = document.createElement("span");
  const removeButton = document.createElement("button");

  textSpan.textContent = taskText;
  removeButton.type = "button";
  removeButton.className = "remove-task";
  removeButton.textContent = "Remove";

  listItem.append(textSpan, removeButton);
  todoList.appendChild(listItem);
};

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskText = todoInput.value.trim();

  if (taskText !== "") {
    createTask(taskText);
    todoInput.value = "";
    todoInput.focus();
  }
});

todoList.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove-task")) {
    event.target.closest("li").remove();
  }
});
