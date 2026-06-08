const noteInput = document.getElementById('note-input');
const addNoteBtn = document.getElementById('add-note-btn');
const notesList = document.getElementById('notes-list');

// Carrega as notas salvas assim que a página abre
document.addEventListener('DOMContentLoaded', loadNotes);

function addNote() {
    const noteText = noteInput.value.trim();

    if (noteText === "") {
        alert("Digite algo antes de adicionar! 💕");
        return;
    }

    createNoteElement(noteText);
    saveNotesToStorage(); // Salva a nova nota no navegador

    noteInput.value = "";
    noteInput.focus();
}

function createNoteElement(text) {
    const noteItem = document.createElement('div');
    noteItem.classList.add('note-item');

    noteItem.innerHTML = `
        <span class="note-text">${text}</span>
        <button class="delete-btn" title="Excluir nota">×</button>
    `;

    const deleteBtn = noteItem.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', function() {
        noteItem.remove();
        saveNotesToStorage(); // Atualiza o banco e remove de vez após deletar
    });

    notesList.appendChild(noteItem);
}

function saveNotesToStorage() {
    const notes = [];
    document.querySelectorAll('.note-text').forEach(note => {
        notes.push(note.textContent);
    });
    localStorage.setItem('kawaii_notes', JSON.stringify(notes));
}

function loadNotes() {
    const savedNotes = JSON.parse(localStorage.getItem('kawaii_notes')) || [];
    savedNotes.forEach(noteText => createNoteElement(noteText));
}

addNoteBtn.addEventListener('click', addNote);
noteInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addNote();
    }
});