import { useState, useEffect } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

// Address of the notes API on the Express server
const API = "/api/notes";

function App() {
  // notes = list of all notes, editNote = the note being edited (or null)
  const [notes, setNotes] = useState([]);
  const [editNote, setEditNote] = useState(null);

  // Get all notes from the server when the page opens
  useEffect(function () {
    loadNotes();
  }, []);

  async function loadNotes() {
    const response = await fetch(API);
    const data = await response.json();
    setNotes(data);
  }

  // Add a new note
  async function addNote(title, text) {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title, text: text })
    });
    loadNotes();
  }

  // Update an existing note
  async function updateNote(id, title, text) {
    await fetch(API + "/" + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title, text: text })
    });
    setEditNote(null);
    loadNotes();
  }

  // Delete a note
  async function deleteNote(id) {
    await fetch(API + "/" + id, { method: "DELETE" });

    // if the deleted note was being edited, clear the form
    if (editNote && editNote._id === id) {
      setEditNote(null);
    }
    loadNotes();
  }

  return (
    <div className="container mt-5">
      <h1 className="text-center">MERN Notes App</h1>
      <p className="text-center text-muted mb-4">
        Made by Hardik Yadav | J250212068
      </p>

      <NoteForm
        onAdd={addNote}
        onUpdate={updateNote}
        editNote={editNote}
        onCancel={() => setEditNote(null)}
      />

      <NoteList
        notes={notes}
        onEdit={setEditNote}
        onDelete={deleteNote}
      />
    </div>
  );
}

export default App;
