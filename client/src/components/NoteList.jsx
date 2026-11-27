function NoteList({ notes, onEdit, onDelete }) {
  // Message when there are no notes
  if (notes.length === 0) {
    return (
      <div className="alert alert-info">No notes yet. Add your first note.</div>
    );
  }

  return (
    <div className="row">
      {notes.map(function (note) {
        return (
          <div className="col-md-4 mb-3" key={note._id}>
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">{note.title}</h5>
                <p className="card-text">{note.text}</p>
              </div>
              <div className="card-footer">
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => onEdit(note)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => onDelete(note._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default NoteList;
