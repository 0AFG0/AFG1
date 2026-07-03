let title = document.getElementById("title");
let taskInput = document.getElementById("input");
let addButton = document.getElementById("add-button");
let message = document.getElementById("message");
let taskCount = document.getElementById("task-count");
let taskList = document.getElementById("task-list");

let count = 0;
let emptyAddClicks = 0;

addButton.addEventListener("click", function() {
let tsk = taskInput.value;    
if (taskInput.value === "") {
emptyAddClicks += 1;
if (emptyAddClicks > 5) {
message.textContent = "Are You idiot?";
} else {
message.textContent = "Please enter a task.";
}
return;
}
emptyAddClicks = 0;
message.textContent = "task added successfully!";
count++;
taskCount.textContent = count;

taskInput.value = "";

let li = document.createElement("li");

let taskspan = document.createElement("span");
taskspan.textContent = tsk;

let noteinput = document.createElement("input");
noteinput.type = "text";
noteinput.placeholder = "Add a note...";
noteinput.style.marginLeft = "8px";

let deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";
deleteButton.style.marginLeft = "8px";

li.appendChild(taskspan);
li.appendChild(noteinput);
li.appendChild(deleteButton);
taskList.appendChild(li);

deleteButton.addEventListener("click", function() {
li.remove();
count--;
taskCount.textContent = count;
message.textContent = "task deleted successfully!";
});
});

