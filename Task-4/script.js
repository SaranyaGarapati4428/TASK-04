let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(){

let task = document.getElementById("taskInput").value;
let priority = document.getElementById("priority").value;
let date = document.getElementById("date").value;
let time = document.getElementById("time").value;

if(task.trim() === ""){
alert("Please enter a task");
return;
}

tasks.push({
task,
priority,
date,
time,
completed:false
});

saveTasks();
renderTasks();

document.getElementById("taskInput").value="";
}

function renderTasks(){

let list = document.getElementById("taskList");
list.innerHTML="";

let search =
document.getElementById("search").value.toLowerCase();

tasks
.filter(item =>
item.task.toLowerCase().includes(search))
.forEach((item,index)=>{

let li=document.createElement("li");

li.className=item.priority.toLowerCase();

li.innerHTML=`
<div class="task-content ${item.completed ? 'completed':''}">
<h3>${item.task}</h3>
<p>Priority: ${item.priority}</p>
<p>📅 ${item.date} ⏰ ${item.time}</p>
</div>

<div class="actions">
<button class="complete"
onclick="toggleTask(${index})">✓</button>

<button class="edit"
onclick="editTask(${index})">✏</button>

<button class="delete"
onclick="deleteTask(${index})">🗑</button>
</div>
`;

list.appendChild(li);

});
}

function toggleTask(index){
tasks[index].completed =
!tasks[index].completed;

saveTasks();
renderTasks();
}

function editTask(index){

let updated =
prompt("Edit Task", tasks[index].task);

if(updated){
tasks[index].task = updated;

saveTasks();
renderTasks();
}
}

function deleteTask(index){

if(confirm("Delete this task?")){
tasks.splice(index,1);

saveTasks();
renderTasks();
}
}

document
.getElementById("search")
.addEventListener("keyup", renderTasks);

renderTasks();