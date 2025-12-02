// সব প্রয়োজনীয় element select করি
const newTaskInput = document.getElementById("new-task");
const form = document.querySelector(".new-task-container");
const incompleteList = document.getElementById("items");
const completeList = document.getElementById("completed-items");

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
}

// delete button => item remove
function handleDelete(event) {
    const btn = event.target;
    const li = btn.closest("li");
    li.remove();
}

// ===== Initial bindings =====

// form submit event
form.addEventListener("submit", handleAddTask);

// পেজ লোডের সময়ই already থাকা checkbox & delete button গুলোকে bind করি
document.addEventListener("DOMContentLoaded", () => {
    // incomplete list-এর checkbox গুলো
    const checkboxes = incompleteList.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach((cb) => cb.addEventListener("change", handleComplete));

    // complete list-এর delete button গুলো
    const deleteButtons = completeList.querySelectorAll(".delete");
    deleteButtons.forEach((btn) =>
        btn.addEventListener("click", handleDelete)
    );
});
