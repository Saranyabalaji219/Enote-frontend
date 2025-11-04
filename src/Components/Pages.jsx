import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Pages.css";
import { API_URL } from "./Config";

function Note({ note, onDelete, onEdit }) {
  return (
    <div className="note">
      <div className="note-content">
        <h3 className="note-title">{note.title}</h3>
        <p className="note-text">{note.description}</p>
      </div>
      <div className="note-actions">
        <button onClick={() => onEdit(note)} className="edit-btn">✎</button>
        <button onClick={() => onDelete(note.id)} className="delete-btn">✕</button>
      </div>
    </div>
  );
}

const Pages = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingNote, setEditingNote] = useState(null); // track note being edited
  const navigate = useNavigate();
  const [uData,setuData] = useState({})

  useEffect(()=>{
    const userData = sessionStorage.getItem("userData")
    setuData(JSON.parse(userData))
    console.log("JSON userdata",JSON.parse(userData))
    console.log("got userdata",userData);    
  },[])

  // ✅ Fetch notes from backend
  useEffect(() => {
    
    if(uData.id){
      axios.get(API_URL + `getAllNotes/${uData.id}`)
      .then((res) => {
        console.log("Get all notes response" , res)
        setNotes(res.data)
      })
      .catch((err) => 
        console.error("Error fetching notes:", err));
    }
      
  }, [uData]);

  // ✅ Add or Update Note
  const saveNote = () => {
    if (title.trim() === "" || description.trim() === "") return;

    if (editingNote) {
      // Update existing note
      axios.put(API_URL + `updateNote/${editingNote.id}`, { title, description })
        .then((res) => {
          console.log("update note API respone", res)
          setNotes(notes.map((note) => (note.id === editingNote.id ? res.data : note)));
          setEditingNote(null);
          setTitle("");
          setDescription("");
        })
        .catch((err) => console.error("Error updating note:", err));
    } else {
      // Add new note
      axios.post(API_URL + "createNote", { title:title, description:description,userId:uData.id })
        .then((res) => {
          console.log("Create note API respone", res)
          setNotes([res.data, ...notes]);
          setTitle("");
          setDescription("");
        })
        .catch((err) => console.error("Error adding note:", err));
    }
  };

  // ✅ Delete note from backend
  const deleteNote = (id) => {
    axios.delete(API_URL + `deleteNote/${id}`)
      .then((res) => {
        console.log("Delete note API response", res)
        setNotes(notes.filter((note) => note.id !== id));
      })
      .catch((err) => console.error("Error deleting note:", err));
  };

  // ✅ Start editing a note
  const startEdit = (note) => {
    setEditingNote(note);
    setTitle(note.title);
    setDescription(note.description);
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("userData")
    navigate("/");
    
  };

  return (
    <div className="app">
      {/* <h1 className="title">📝 Notes App</h1> */}
      <button className="logout-btn" onClick={logout}>
    Logout
  </button>
     <div className="header">
  
  <h1 className="title">📝 Notes App</h1>
</div>

      {/* Add / Edit Note Section */}
      <div className="input-section">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter note title..."
          className="note-input"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter note description..."
          className="note-textarea"
          rows="4"
        ></textarea>
        <button onClick={saveNote} className="add-btn">
          {editingNote ? "💾 Update Note" : "➕ Add Note"}
        </button>
        {editingNote && (
          <button
            className="cancel-btn"
            onClick={() => {
              setEditingNote(null);
              setTitle("");
              setDescription("");
            }}
          >
            ❌ Cancel
          </button>
        )}
      </div>

      {/* Notes List Section */}
      <div className="notes-container">
        <h2 className="notes-heading">📌 Your Notes</h2>
        {notes.length === 0 ? (
          <p className="empty-text">No notes yet. Add one!</p>
        ) : (
          <div className="notes-list">
            {notes.map((note) => (
              <Note key={note.id} note={note} onDelete={deleteNote} onEdit={startEdit} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Pages;
