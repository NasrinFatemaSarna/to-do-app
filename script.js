// ==== Local Storage key ====
const STORAGE_KEY = "todoAppData";

// সব প্রয়োজনীয় element select করি
const newTaskInput = document.getElementById("new-task");
const form = document.querySelector(".new-task-container");
const incompleteList = document.getElementById("items");
const completeList = document.getElementById("completed-items");

// ===== Helper: storage save করার ফাংশন =====
function saveToStorage() {
    const incompleteTasks = [];
    const completeTasks = [];

    // অসম্পূর্ণ টাস্কগুলো collect করি
    const incompleteItems = incompleteList.querySelectorAll("li.item");
    incompleteItems.forEach((li) => {
        const label = li.querySelector("label");
        if (label) {
            incompleteTasks.push(label.textContent.trim());
        }
    });

    // সম্পূর্ণ টাস্কগুলো collect করি
    const completeItems = completeList.querySelectorAll("li.item");
    completeItems.forEach((li) => {
        // আমরা span ব্যবহার করেছি, তবে পুরোনো HTML এ সরাসরি টেক্সট থাকতে পারে
        let text = "";
        const span = li.querySelector("span");
        if (span) {
            text = span.textContent.trim();
        } else {
            // প্রথম text node থেকে টেক্সট নেওয়ার চেষ্টা
            if (li.firstChild && li.firstChild.nodeType === Node.TEXT_NODE) {
                text = li.firstChild.textContent.trim();
            }
        }
        if (text) {
            completeTasks.push(text);
        }
    });

    const data = {
        incomplete: incompleteTasks,
        complete: completeTasks,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// ===== Helper: storage থেকে data load =====
function loadFromStorage() {
    const dataStr = localStorage.getItem(STORAGE_KEY);
    if (!dataStr) {
        // প্রথমবার হলে, current HTML থেকে একবার save করে রাখি
        saveToStorage();
        return;
    }

    let data;
    try {
        data = JSON.parse(dataStr);
    } catch (e) {
        console.error("Invalid storage data", e);
        return;
    }

    // পুরোনো লিস্ট ক্লিয়ার করি
    incompleteList.innerHTML = "";
    completeList.innerHTML = "";

    // incomplete tasks থেকে li বানাই
    if (Array.isArray(data.incomplete)) {
        data.incomplete.forEach((text) => {
            const li = createIncompleteItem(text);
            incompleteList.appendChild(li);
        });
    }

    // complete tasks থেকে li বানাই
    if (Array.isArray(data.complete)) {
        data.complete.forEach((text) => {
            const li = createCompleteItem(text);
            completeList.appendChild(li);
        });
    }
}

// ===== Helper functions =====

// অসম্পূর্ণ টাস্কের <li> বানানোর ফাংশন
function createIncompleteItem(text) {
    const li = document.createElement("li");
    li.className = "item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const label = document.createElement("label");
    label.textContent = text;

    li.appendChild(checkbox);
    li.appendChild(label);

    // checkbox change হলে complete list-এ পাঠাবো
    checkbox.addEventListener("change", handleComplete);

    return li;
}

// সম্পূর্ণ টাস্কের <li> বানানোর ফাংশন
function createCompleteItem(text) {
    const li = document.createElement("li");
    li.className = "item";

    // text
    const spanText = document.createElement("span");
    spanText.textContent = text;

    // delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", handleDelete);

    li.appendChild(spanText);
    li.appendChild(deleteBtn);

    return li;
}

// ===== Event handlers =====

// নতুন টাস্ক add
function handleAddTask(event) {
    event.preventDefault(); // form submit করলে পেজ reload বন্ধ

    const text = newTaskInput.value.trim();
    if (!text) return; // empty হলে কিছু করবে না

    const li = createIncompleteItem(text);
    incompleteList.appendChild(li);

    newTaskInput.value = "";

    // প্রতিবার change হলে storage update
    saveToStorage();
}

// checkbox => complete list
function handleComplete(event) {
    const checkbox = event.target;
    const li = checkbox.closest("li");
    const label = li.querySelector("label");
    const taskText = label.textContent;

    // পুরোনো li remove
    li.remove();

    // নতুন complete item বানিয়ে complete list-এ পাঠাই
    const completeItem = createCompleteItem(taskText);
    completeList.appendChild(completeItem);

    // storage update
    saveToStorage();
}

// delete button => item remove
function handleDelete(event) {
    const btn = event.target;
    const li = btn.closest("li");
    li.remove();

    // storage update
    saveToStorage();
}

// ===== Initial bindings =====

// form submit event
form.addEventListener("submit", handleAddTask);

// পেজ লোডের সময়
document.addEventListener("DOMContentLoaded", () => {
    // আগে storage থেকে data load করি
    loadFromStorage();

    // এরপর (যদি default HTML থেকে আসে) checkbox & delete button গুলো bind করি
    const checkboxes = incompleteList.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach((cb) => cb.addEventListener("change", handleComplete));

    const deleteButtons = completeList.querySelectorAll(".delete");
    deleteButtons.forEach((btn) =>
        btn.addEventListener("click", handleDelete)
    );
});
