const modalForm = document.getElementById("modal-form");

const nameInput = document.getElementById("name-input");

const table = document.getElementById("table-tasks");

const addModal = document.getElementById("addModal");

const totalCount = document.getElementById("total-count");
const doneCount = document.getElementById("done-count");
const leftCount = document.getElementById("left-count");

// ? TEMA DEĞİŞTİRME BUTONU

const themeBtn = document.getElementById("theme-button");



let tasks = [
    { id: 1, name: "Proje ödevini bitirmelisin!", completed: false }
];



modalForm.addEventListener("submit", (e) => {

    e.preventDefault(); 

    if (nameInput.value !== "") {

        const newTasks = {
            id: Date.now(),
            name: nameInput.value,
            completed: false   
        }

        tasks.push(newTasks);

        console.log(tasks);

        showTasks();

        nameInput.value = "";

        bootstrap.Modal.getOrCreateInstance(addModal).hide();
    }
})



const showTasks = () => {

    
    const rows = Array.from(table.children);

    rows.forEach(row => {
        row.remove();
    })


    tasks.forEach(task => {

       
        const lineClass = task.completed === true ? "text-decoration-line-through text-body-secondary" : "";
        const checkedAttr = task.completed === true ? "checked" : "";

        const newRow = `
                    <tr data-row-id="${task.id}" >
                        <td class="align-middle ${lineClass}">${task.name}</td>
                        <td class="align-middle">
                            <div class="d-flex justify-content-end align-items-center gap-3">
                                <input class="form-check-input fs-4 m-0" type="checkbox" ${checkedAttr} onclick="toggleTask(${task.id})" aria-label="Görevi tamamla">
                                <button class="btn btn-sm btn-outline-danger" onclick="deleteRow(${task.id})">SİL</button>
                            </div>
                        </td>
                    </tr>
        `

        table.insertAdjacentHTML("beforeend", newRow);
    })

    updateCounts();
}


const toggleTask = (id) => {

    tasks.forEach(task => {
        if (task.id === id) {
            task.completed = task.completed === true ? false : true;
        }
    })

    showTasks();
}


// görev silen fonksiyonumuz
const deleteRow = (id) => {

    
    tasks = tasks.filter((element) => element.id !== id)

   
    showTasks();
}


const updateCounts = () => {

    let total = 0;
    let done = 0;

  
    tasks.forEach(task => {
        total = total + 1;

        if (task.completed === true) {
            done = done + 1;
        }
    })

    totalCount.innerText = total;
    doneCount.innerText = done;
    leftCount.innerText = total - done;
}


themeBtn.addEventListener('click', () => {

    const theme = document.documentElement.getAttribute('data-bs-theme');

  
    const newTheme = theme === "dark" ? 'light' : 'dark';


    document.documentElement.setAttribute('data-bs-theme', newTheme);

    themeBtn.innerText = newTheme === "dark" ? 'Aydınlık Tema' : 'Karanlık Tema';
})


showTasks();

const noteInput = document.getElementById("note-input");
const clearNoteBtn = document.getElementById("clear");

// Temizle butonuna basıldığında not kutusunu boşalt
clearNoteBtn.addEventListener("click", () => {
    noteInput.value = "";
})
