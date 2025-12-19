let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  const list = document.getElementById("todayTasks");
  list.innerHTML = "";

  if (tasks.length === 0) {
    list.innerHTML = "<li>No tasks yet ✨</li>";
    return;
  }

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = "📌 " + task;
    list.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (!input.value) return;

  tasks.push(input.value);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  input.value = "";
  renderTasks();
}

function studyPrompt() {
  const prompt = `
I am a student. Please help me create:
- A study plan
- Practice questions
- Review schedule

Subject:
Topics I’m studying:
Test date:

Please do NOT give me answers to graded assignments.
  `;
  document.getElementById("promptBox").textContent = prompt;
}

renderTasks();
