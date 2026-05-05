let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if(!currentUser){
    window.location.href = "index.html";
}


let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = null;
let timer = null;

displayNotes();

/* ADD NOTE */
function addNote(){
    let title = document.getElementById("title").value.trim();
    let content = document.getElementById("content").value.trim();

    if(title === "" || content === "") return;

    notes.push({title, content});
    localStorage.setItem("notes", JSON.stringify(notes));

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";

    displayNotes();
}

/* DISPLAY NOTES */
function displayNotes(list = notes){
    let data = document.getElementById("notes");
    data.innerHTML = "";

    list.forEach((note, index) => {
        data.innerHTML += `
        <div class="col-md-3">
            <div class="card shadow-sm h-100">
                <div class="card-body">
                    <h5>${note.title}</h5>
                    <p style="max-height:80px; overflow:auto;">
                        ${note.content}
                    </p>

                    <button class="btn btn-warning w-100 mb-2" onclick="openEditModal(${index})">Edit</button>
                    <button class="btn btn-danger w-100" onclick="deleteNote(${index})">Delete</button>
                </div>
            </div>
        </div>
        `;
    });
}

/* DELETE NOTE  */


function deleteNote(index){
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes();
}


let modal = null;

function openEditModal(index){
    let note = notes[index];

    document.getElementById("editTitle").value = note.title;
    document.getElementById("editContent").value = note.content;

    editIndex = index;

    modal = new bootstrap.Modal(document.getElementById("editModal"));
    modal.show();

    setTimeout(() => {
        document.getElementById("editTitle").focus();
    }, 200);
}

/* AUTO UPDATE */

let timer;

function autoUpdate(){
    if(editIndex === null) return;

    clearTimeout(timer);

    timer = setTimeout(() => {
        let title = document.getElementById("editTitle").value.trim();
        let content = document.getElementById("editContent").value.trim();

        notes[editIndex] = {title, content};
        localStorage.setItem("notes", JSON.stringify(notes));

        displayNotes();
    }, 300); 
}

/* SAVE EDIT */

function saveEdit(){
    if(editIndex === null) return;

    let title = document.getElementById("editTitle").value.trim();
    let content = document.getElementById("editContent").value.trim();

    notes[editIndex] = {title, content};

    localStorage.setItem("notes", JSON.stringify(notes));

    displayNotes();

    let modalEl = document.getElementById("editModal");
    let modal = bootstrap.Modal.getInstance(modalEl);
    if(modal) modal.hide();

    editIndex = null;
}

/*  SEARCH */
function searchNote(){
    let key = document.getElementById("search").value.toLowerCase().trim();

    if(key === ""){
        displayNotes();
        return;
    }

    let filtered = notes.filter(n =>
        n.title.toLowerCase().startsWith(key)
    );

    displayNotes(filtered);
}

/* LOGOUT */
function logout(){
    localStorage.clear();
    window.location.href = "index.html";
}