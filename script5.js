const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes();
}

function renderNotes() {
    notesContainer.innerHTML = "";
    notes.forEach((note, index) => {
        const noteDiv = document.createElement("div");
        noteDiv.classList.add("note");
        noteDiv.innerHTML = `
            <p>${note}</p>
            <button onclick="deleteNote(${index})">X</button>
        `;
        notesContainer.appendChild(noteDiv);
    });
}

function deleteNote(index) {
    notes.splice(index, 1);
    saveNotes();
}

addBtn.addEventListener("click", () => {
    const noteText = noteInput.value.trim();
    if (noteText === "") return;
    notes.push(noteText);
    noteInput.value = "";
    saveNotes();
});

// Initial render
renderNotes();
