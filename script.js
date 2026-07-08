let tasks = JSON.parse(localStorage.getItem("data")) || [];
let id = tasks.length ? Math.max(...tasks.map((task) => task.id)) : 0;
const addTasksBtn = document.querySelector("#addBtn");
const inputFieldElm = document.querySelector("#taskInput");
let tasksList = document.querySelector("#taskList");
const filters = document.querySelector(".filters");
const allBtn = filters.querySelector('[data-filter="all"]'); //.classList.contains('active');
const completedBtn = filters.querySelector('[data-filter="completed"]'); //.classList.contains('active');
const pendingBtn = filters.querySelector('[data-filter="pending"]'); //.classList.contains('active');

addTasksBtn.addEventListener("click", addTaskAction);
inputFieldElm.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTaskAction();
});

tasksList.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
        const li = e.target.closest("li");
        const id = Number(li.dataset.id);
        let tempIdx;
        tasks.forEach((tsk, idx) => {
            if (tsk.id == id) {
                tempIdx = idx;
            }
        });
        if(tempIdx >= 0)
        clearTimeout(tasks[tempIdx]?.completedTimeoutId);
        tasks.splice(tempIdx, 1);
        li.remove();
    }

    if (e.target.classList.contains("complete-btn")) {
        const li = e.target.closest("li");
        const id = Number(li.dataset.id);
        let tempIdx;
        tasks.forEach((tsk, idx) => {
            if (tsk.id == id) {
                tasks[idx].completed = true;
                tempIdx = idx;
            }
            });
        console.log("completed");
        if(tempIdx >= 0)
        tasks[tempIdx].completedTimeoutId = setTimeout(() => {
            tasks.forEach((tsk, idx) => {
            if (tsk.id == id) {
                tasks.splice(idx, 1);
            }
            });
            updateAndSaveData();
        }, 5000);
    }

    if (e.target.classList.contains("undo-button")) {
        const li = e.target.closest("li");
        const task = tasks.find((tsk) => tsk.id == Number(li.dataset.id));
        li.classList.remove("completed-task");
        task.completed = false;
        clearTimeout(task.completedTimeoutId);
        delete task.completedTimeoutId;
    }

    updateAndSaveData();
});

filters.addEventListener("click", (e) => {
    let listTemp = "";
    console.log(tasks);
    if (e.target.dataset.filter == "all") {
        if (completedBtn.classList.contains("active")) {
            completedBtn.classList.remove("active");
        }

        if (pendingBtn.classList.contains("active")) {
            pendingBtn.classList.remove("active");
        }

        allBtn.classList.add("active");
        tasks.forEach((val, idx) => {
            if (!val.completed)
                listTemp += `
            <li class="list-element" data-id="${val.id}">
                <span class="task-text">
                   ${val.text}
                </span>
                
                <div class="task-actions">
                <button class="complete-btn">
                ✓
                </button>
                
                <button class="delete-btn">
                ✕
                </button>

                </div>
            </li>`;
            else
                listTemp += `
            <li class="list-element completed-task" data-id="${val.id}">
            <span> 
            to undo it press
           <button class="undo-button filter-btn">
            undo
            </button>
            </span>
            </li>`;
        });
        tasksList.innerHTML = listTemp;
    } else if (e.target.dataset.filter == "completed") {
        if (allBtn.classList.contains("active")) {
            allBtn.classList.remove("active");
        }

        if (pendingBtn.classList.contains("active")) {
            pendingBtn.classList.remove("active");
        }

        completedBtn.classList.add("active");
        tasks.forEach((val, idx) => {
            if (val.completed) {
                listTemp += `
            <li class="list-element completed-task" data-id="${val.id}">
            <span> 
            to undo it press
           <button class="undo-button filter-btn">
            undo
            </button>
            </span>
            </li>`;
            }
        });
        tasksList.innerHTML = listTemp;
    } else if (e.target.dataset.filter == "pending") {
        if (completedBtn.classList.contains("active")) {
            completedBtn.classList.remove("active");
        }

        if (allBtn.classList.contains("active")) {
            allBtn.classList.remove("active");
        }

        pendingBtn.classList.add("active");
        tasks.forEach((val, idx) => {
            if (!val.completed) {
                listTemp += `
            <li class="list-element" data-id="${val.id}">
                <span class="task-text">
                   ${val.text}
                </span>
                
                <div class="task-actions">
                <button class="complete-btn">
                ✓
                </button>
                
                <button class="delete-btn">
                ✕
                </button>

                </div>
            </li>`;
            }
        });
        tasksList.innerHTML = listTemp;
    }
});

window.addEventListener('DOMContentLoaded', () => {
  const entries = performance.getEntriesByType('navigation');
  
  if (entries.length > 0) {
    const navigationType = entries[0].type;
    
    if (navigationType === 'reload') {
      console.log('This page was reloaded!');
      executeReloadAction();
    } else {
      console.log(`This page was loaded via: ${navigationType}`);
    }
  }
});

function executeReloadAction() {
tasks.forEach((tsk, idx) => {
    if(tsk.completed)
    {
        const id = Number(tsk.id);
        tsk.completedTimeoutId = setTimeout(() => {
        const tempIdx = tasks.findIndex(task => task.id == id);
        tasks.splice(tempIdx, 1);
        updateAndSaveData();
        }, 5000);
    }
})
}

function updateAndSaveData() {
    RenderList();
    localStorage.setItem("data", JSON.stringify(tasks));
}

function RenderList() {
    const Forcedclick = new Event("click", { bubbles: true });
    allBtn.dispatchEvent(Forcedclick);
}

function addTaskAction() {
    const text = inputFieldElm.value;
    let currId = ++id;
    if (text.trim()) {
        const newTask = {
            id: currId,
            text: text,
            completed: false,
        };
        tasks.push(newTask);
        updateAndSaveData();
        inputFieldElm.value = "";
    }
}


updateAndSaveData();
