document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "todoAppData";

    const DEFAULT_DATA = {
        incomplete: ["Learn CSS", "Learn Tailwind CSS", "Learn Basic JavaScript"],
        complete: ["Learn HTML"],
    };

    const newTaskInput = document.getElementById("new-task");
    const form = document.querySelector(".new-task-container");
    const incompleteList = document.getElementById("items");
    const completeList = document.getElementById("completed-items");

    let data = {
        incomplete: [],
        complete: [],
    };

    function saveData() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    function loadData() {
        const str = localStorage.getItem(STORAGE_KEY);
        if (!str) {
            data = { ...DEFAULT_DATA };
            return;
        }
        try {
            const parsed = JSON.parse(str);
            data = {
                incomplete: parsed.incomplete || [],
                complete: parsed.complete || [],
            };
        } catch {
            data = { ...DEFAULT_DATA };
        }
    }

    function render() {
        incompleteList.innerHTML = "";
        completeList.innerHTML = "";

        data.incomplete.forEach((text, index) => {
            const li = document.createElement("li");
            li.className = "item";
            li.dataset.index = index;

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";

            const span = document.createElement("span");
            span.textContent = text;

            li.appendChild(checkbox);
            li.appendChild(span);
            incompleteList.appendChild(li);
        });

        data.complete.forEach((text, index) => {
            const li = document.createElement("li");
            li.className = "item";
            li.dataset.index = index;

            const span = document.createElement("span");
            span.textContent = text;

            const del = document.createElement("button");
            del.textContent = "Delete";
            del.className = "delete";

            li.appendChild(span);
            li.appendChild(del);
            completeList.appendChild(li);
        });
    }

    function addTask(text) {
        data.incomplete.push(text);
        saveData();
        render();
    }

    function moveToComplete(index) {
        const [task] = data.incomplete.splice(index, 1);
        if (task !== undefined) {
            data.complete.push(task);
            saveData();
            render();
        }
    }

    function deleteTask(index) {
        data.complete.splice(index, 1);
        saveData();
        render();
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = newTaskInput.value.trim();
        if (!text) return;

        addTask(text);
        newTaskInput.value = "";
    });

    incompleteList.addEventListener("change", (e) => {
        if (!e.target.matches('input[type="checkbox"]')) return;

        const li = e.target.closest("li");
        const index = Number(li.dataset.index);

        moveToComplete(index);
    });

    completeList.addEventListener("click", (e) => {
        if (!e.target.matches("button.delete")) return;

        const li = e.target.closest("li");
        const index = Number(li.dataset.index);

        deleteTask(index);
    });

    loadData();
    render();
});
