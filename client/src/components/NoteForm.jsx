import { useState, useEffect } from "react";

function NoteForm({ onAdd, onUpdate, editNote, onCancel }) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  // When Edit is clicked, fill the form with that note
  useEffect(function () {
    if (editNote) {
      setTitle(editNote.title);
      setText(editNote.text);
    } else {
      setTitle("");
      setText("");
    }
  }, [editNote]);

  function handleSubmit(event) {
    event.preventDefault();

    if (title.trim() === "" || text.trim() === "") {
      alert("Please fill the title and the note");
      return;
    }

    if (editNote) {
      onUpdate(editNote._id, title, text);
    } else {
      onAdd(title, text);
    }

    setTitle("");
    setText("");
  }

  return (
    <div className="card mb-4">
      <div className="card-body">
        <h5 className="card-title">{editNote ? "Edit Note" : "Add Note"}</h5>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="title" className="form-label">Title</label>
            <input
              type="text"
              id="title"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="text" className="form-label">Note</label>
            <textarea
              id="text"
              className="form-control"
              rows="3"
              value={text}
              onChange={(e) => setText(e.target.value)}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary me-2">
            {editNote ? "Update" : "Add"}
          </button>

          {editNote && (
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default NoteForm;
