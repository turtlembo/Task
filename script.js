const main = document.querySelector("#main");
const cardContent = document.querySelector("#card-content");
const taskForm = document.querySelector("#task-form");
const task = document.querySelector("#task");
const addBtn = document.querySelector("#add");

let isList = false;

// let tasks = '["task1", "task2"]';
// localStorage.setItem('tasks', tasks)

taskForm.addEventListener('submit', controller);
window.addEventListener('DOMContentLoaded', getTaskFromLs)
function deleteTaskWrapper(){
    document.querySelector(".collection").addEventListener('click', deleteTask)
}
function clearTasksWrapper(){
    document.querySelector(".clear-tasks").addEventListener("click", clearTasks)
}
function filterTasksWrapper(){
    document.querySelector("#filter").addEventListener('input', filterTasks);
}

function getTaskFromLs(){
    let tasks= JSON.parse(localStorage.getItem('tasks'));
    if(tasks && tasks.length !=0){
        createList();
        isList=true;
        tasks.forEach((task)=>{
        createTask(task);
        }) ;
        deleteTaskWrapper();
        clearTasksWrapper();
        filterTasksWrapper();
    }
    // console.log(tasks);
}

function saveTaskInLS(item){
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    if(tasks){
        tasks.push(item);
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }else{
        tasks=[];
        tasks.push(item);
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
}

function deleteTaskFromLS(value){
    var tasks = JSON.parse(localStorage.getItem('tasks'));
    tasks.forEach(function(item,ind){
        if(value == item){
            tasks.splice(ind,1);
        }
    }) 
    localStorage.setItem('tasks', JSON.stringify(tasks))
}

function clearTasksFromLs(){
    localStorage.removeItem('tasks')
}

function controller(e){
    e.preventDefault();
    if(!task.value){
        alert("Введите хоть что-нибудь");
    }else{
        if (!isList){
            isList = true;
            createList();
            deleteTaskWrapper();
            clearTasksWrapper();
            filterTasksWrapper();
        }
        createTask(task.value);
        saveTaskInLS(task.value);
        task.value = '';
    }
}

function filterTasks(){
    const liArr = document.querySelectorAll('.collection li');
    const that = this;
    liArr.forEach(function(li, index){
        if(li.textContent.trim().toLowerCase().indexOf(that.value.toLowerCase()) > -1){
            li.hidden = false;
        } else{
            li.hidden = true;
        }
    })
}

function clearTasks(e){
    e.preventDefault();
    if(confirm('Are you sure?')){
        document.querySelector(".card-action").remove();
        clearTasksFromLs();
        isList = false;
    }
}

function deleteTask(e){
    e.preventDefault();
    if(e.target.matches('.delete-item>*')){
        e.target.parentElement.parentElement.remove();
        deleteTaskFromLS(e.target.parentElement.parentElement.textContent.trim());
    }

    if(!document.querySelector(".collection li")){
        document.querySelector(".card-action").remove();
        isList = false;
    }

}

function createList(){
    const markup = `<div class="card-action">
    <h5 id="task-title">Tasks</h5>
    <div class="input-field col s12">
        <input type="text" name="filter" id="filter">
        <label for="filter">Filter Tasks</label>
    </div>
    <ul class="collection">

    </ul>
    <a class="clear-tasks btn black" href="">Clear Tasks</a>
    </div>`;
    cardContent.insertAdjacentHTML('afterend', markup)
}

function createTask(item){
    const markup = 
     `<li class="collection-item">
        ${item}
        <a href="#" class="delete-item secondary-content">
        <i class="fa fa-remove"></i>
        </a>
    </li>`;
    document.querySelector('.collection').insertAdjacentHTML('beforeend', markup)
}

