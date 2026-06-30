import React, { useState } from 'react';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [showWarning, setShowWarning] = useState(true);
  const [draggedItemIndex, setDraggedItemIndex] = useState(null);

  const addNote = () => {
    if (inputValue.trim() === "") return;
    const newNote = { id: Date.now(), text: inputValue, title: "" };
    setNotes([newNote, ...notes]);
    setInputValue("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const editHeading = (id) => {
    const newTitle = prompt("Enter heading:");
    if (newTitle === null) return;
    setNotes(notes.map(n => n.id === id ? {...n, title: newTitle} : n));
  };

  // Drag Handlers
  const onDragStart = (e, index) => {
    setDraggedItemIndex(index);
  };
  const onDragOver = (e, index) => {
    e.preventDefault();
    if (draggedItemIndex === index) return;
    const newNotes = [...notes];
    const item = newNotes.splice(draggedItemIndex, 1)[0];
    newNotes.splice(index, 0, item);
    setDraggedItemIndex(index);
    setNotes(newNotes);
  };

  return (
    <div className="container">
      <h1>Short Notes</h1>

      {showWarning && (
        <div className="info-banner">
          <span><strong>INFO:</strong> Notes are cleared on refresh. Drag cards to reorder.</span>
          <button className="btn-base dismiss-btn" onClick={() => setShowWarning(false)}>DISMISS</button>
        </div>
      )}

      <div className="input-box">
        <textarea 
          placeholder="What's on your mind?" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button className="btn-base add-btn" onClick={addNote}>SAVE NOTE</button>
      </div>

      <div className="notes-grid">
        {notes.map((note, index) => (
          <div 
            key={note.id} 
            className="note-card"
            draggable
            onDragStart={(e) => onDragStart(e, index)}
            onDragOver={(e) => onDragOver(e, index)}
            onDragEnd={() => setDraggedItemIndex(null)}
          >
            {note.title && <div className="note-title">{note.title}</div>}
            <div className="note-text">{note.text}</div>

            <div className="card-actions">
              <button className="heading-btn" onClick={() => editHeading(note.id)}>
                {note.title ? "EDIT TITLE" : "+ TITLE"}
              </button>
              <button className="delete-btn" onClick={() => deleteNote(note.id)}>
                [DELETE]
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;