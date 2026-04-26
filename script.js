let selectedDate = "";

const dateInput = document.getElementById("dateInput");
const morningInput = document.getElementById("morningInput");
const nightInput = document.getElementById("nightInput");

dateInput.value = new Date().toISOString().split("T")[0];
selectedDate = dateInput.value;

dateInput.addEventListener("change", function () {
    selectedDate = dateInput.value;
    loadData();
});

morningInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addItem("morning");
    }
});

nightInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addItem("night");
    }
});

function getData() {
    return JSON.parse(localStorage.getItem("skincare")) || {};
}

function saveData(data) {
    localStorage.setItem("skincare", JSON.stringify(data));
}

function loadData() {
    const data = getData();

    if (!data[selectedDate]) {
        data[selectedDate] = {
            morning: [],
            night: []
        };
    }

    updateList("morningList", data[selectedDate].morning);
    updateList("nightList", data[selectedDate].night);
}

function updateList(listId, items) {
    const list = document.getElementById(listId);
    list.innerHTML = "";

    items.forEach((item, index) => {
        let li = document.createElement("li");
        li.innerText = item;

        let del = document.createElement("button");
        del.innerText = "x";
        del.onclick = () => deleteItem(listId, index);

        li.appendChild(del);
        list.appendChild(li);
    });
}

function addItem(type) {
    const input = document.getElementById(type + "Input");

    if (input.value.trim() === "") {
        return;
    }

    const data = getData();

    if (!data[selectedDate]) {
        data[selectedDate] = {
            morning: [],
            night: []
        };
    }

    data[selectedDate][type].push(input.value.trim());

    saveData(data);
    input.value = "";
    loadData();
}

function deleteItem(listId, index) {
    const data = getData();
    let type = listId.includes("morning") ? "morning" : "night";

    data[selectedDate][type].splice(index, 1);

    saveData(data);
    loadData();
}

loadData();