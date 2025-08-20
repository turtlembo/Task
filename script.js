const main = document.querySelector("#main");
const cardContent = document.querySelector("#card-content");
const taskForm = document.querySelector("#task-form");
const task = document.querySelector("#task");
const addBtn = document.querySelector("#add");

var isList = false;

taskForm.addEventListener('submit', controller);
function deleteTaskWrapper(){
    document.querySelector(".collection").addEventListener('click', deleteTask)
}
function clearTasksWrapper(){
    document.querySelector(".clear-tasks").addEventListener("click", clearTasks)
}
function filterTasksWrapper(){
    document.querySelector("#filter").addEventListener('input', filterTasks);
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
        createTask();
        task.value = '';
    }
}

function filterTasks(){
    const liArr = document.querySelectorAll('.collection li');
    const that = this;
    liArr.forEach(function(li, index){
        if(li.textContent.trim().indexOf(that.value) > -1){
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
        isList = false;
    }
}

function deleteTask(e){
    e.preventDefault();
    if(e.target.matches('.delete-item>*')){
        e.target.parentElement.parentElement.remove();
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

function createTask(){
    const markup = 
     `<li class="collection-item">
        ${task.value}
        <a href="#" class="delete-item secondary-content">
        <i class="fa fa-remove"></i>
        </a>
        </li>`;
    document.querySelector('.collection').insertAdjacentHTML('beforeend', markup)
}

