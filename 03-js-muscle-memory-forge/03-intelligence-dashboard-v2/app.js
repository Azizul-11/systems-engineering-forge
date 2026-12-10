const searchInp = document.createElement("input");
searchInp.placeholder = "Search anything...";
document.body.appendChild(searchInp)
const inp = document.createElement("input");
const btn = document.createElement("button");
btn.innerText = "Add Task";
const ull = document.createElement('ul');


document.body.appendChild(inp);
document.body.appendChild(btn);
document.body.appendChild(ull);

class Task {
    constructor(text) {
        this.id = Date.now();
        this.text = text;
        this.completed=false;
    }
}

class Dashboard {
    constructor() {
        this.statsElement=document.createElement('p');
        this.statsElement.style.fontWeight="bold";
        document.body.prepend(this.statsElement);
        this.quoteElement = document.createElement('p');
        this.quoteElement.style.fontStyle = "italic";
        document.body.appendChild(this.quoteElement)

        const saveTask = localStorage.getItem("strTask");
        this.tasks = JSON.parse(saveTask) || [];

        this.tasks.forEach((task) => {
            this.renderTask(task);
        });
        this.updateStats();

        ull.addEventListener('click', (event) => {
            if (event.target.tagName === "BUTTON") {
                const liiElement = event.target.parentElement;
                const clickedId = liiElement.dataset.id;

                this.deleteTask(clickedId);

                liiElement.remove();
            }else if(event.target.tagName==="LI"){
                const clickedId=event.target.dataset.id;
                this.toggleTask(clickedId);
            }
        })
        this.fetchIntelligence();
    }

     updateStats(){
        const total=this.tasks.length;
        const completed=this.tasks.filter(task=> task.completed).length;
        const percentage=total===0 ? 0: Math.round((completed/total)*100);
        this.statsElement.innerText = `${completed} / ${total} Tasks Completed (${percentage}%)`;
    }

    renderTask(task) {
        const TaskLII = document.createElement('li');
        const delBtn = document.createElement('button');
        delBtn.innerText = "X";

        if(task.completed==true)
        {
            TaskLII.style.textDecoration="line-through";
            TaskLII.style.opacity="0.6";
        }
        if (task.text == "") {
            return;
        }
        else {
            TaskLII.innerText = task.text;
            TaskLII.dataset.id = task.id;
            TaskLII.appendChild(delBtn);
            ull.appendChild(TaskLII);
        }
    }

    addTask(text) {
        const newTask = new Task(text);
        this.tasks.push(newTask);
        localStorage.setItem("strTask", JSON.stringify(this.tasks))
        this.renderTask(newTask);
        this.updateStats();
    }
    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id != id)
        localStorage.setItem("strTask", JSON.stringify(this.tasks))
        this.updateStats();
    }

    toggleTask(id){
        this.tasks=this.tasks.map(task=>{
            if(task.id===Number(id)){
                return {...task, completed: !task.completed};
            }
            return task;
        })
        localStorage.setItem("strTask", JSON.stringify(this.tasks));
        this.filterTask(searchInp.value);
        this.updateStats();
    }

    async fetchIntelligence() {
        try {
            this.quoteElement.innerText = "Fething Quote....."
            const response = await fetch("https://dummyjson.com/quotes/random")

            const data = await response.json();

            this.quoteElement.innerText = `${data.quote} - ${data.author}`
        } catch (error) {
            console.log(error);
            this.quoteElement.innerText = "Error fetching quote."
        }

    }

    filterTask(searchTerms) {
        ull.innerHTML = "";
        const filteredTask = this.tasks.filter(task => {
            return task.text.toLowerCase().includes(searchTerms.toLowerCase());
        })

        filteredTask.forEach((task) => {
            this.renderTask(task);
        });
    }   
}


const myFirstTask = new Task("Learn OOP");
console.log(myFirstTask);


function debounce(fn, delay){
    let timerId;
    return function(...args){
        clearTimeout(timerId);
        timerId=setTimeout(()=>{
            fn(...args)
        }, delay)
    }
}

const app = new Dashboard();


btn.addEventListener("click", function () {
    const text = inp.value;
    if (text !== "") {
        app.addTask(text);
        inp.value = "";
    }
})


const debounceSearch=debounce(function(event){
    app.filterTask(event.target.value)
}, 300)
searchInp.addEventListener("input", debounceSearch)
