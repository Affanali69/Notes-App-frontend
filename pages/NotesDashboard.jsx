import React, { useState, useEffect, useContext } from "react"; 
import api from "../api";
import Swal from "sweetalert2";
import { AuthContext } from "../context/AuthContext"; 
import './Dashboard.css';


export default function NotesDashboard() {
    const [notes, setNotes] = useState([]);
    const [newNote, setNewNote] = useState("");
    const [editNote, setEditNote] = useState(null); 
    const { logout } = useContext(AuthContext); 

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        try {
            const res = await api.get("/notes");
            setNotes(res.data);
        } catch (err) {
            if (err.response && err.response.status === 401) {
                 Swal.fire('Session Expired', 'Please log in again.', 'warning').then(() => logout());
            } else {
                 Swal.fire("Error", "Cannot fetch notes", "error");
            }
        }
    };

    const startEdit = (note) => {
        setNewNote(note.title);
        setEditNote(note);
    };

    const handleCreateOrUpdate = async () => {
        if (!newNote) return;
        try {
            if (editNote) {
                await api.patch(`/notes/${editNote._id}`, { title: newNote, content: newNote });
                Swal.fire('Updated!', 'Note updated successfully.', 'success');
                setEditNote(null);
            } else {
                await api.post("/notes", { title: newNote, content: newNote }); 
                Swal.fire('Created!', 'New note added.', 'success');
            }
            setNewNote("");
            fetchNotes(); 
        } catch (err) {
            const errorMsg = err.response?.data?.msg || `Cannot ${editNote ? 'update' : 'add'} note.`;
            Swal.fire("Error", errorMsg, "error");
        }
    };

    const handleLogout = () => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You will be logged out!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, logout'
        }).then((result) => {
            if (result.isConfirmed) {
                logout();
                Swal.fire('Logged Out!', 'See you soon.', 'success');
            }
        });
    };

    const deleteNote = async (id) => {
        try {
            await api.delete(`/notes/${id}`);
            setNotes(notes.filter((note) => note._id !== id));
            Swal.fire('Deleted!', 'Note removed.', 'success');
        } catch (err) {
            Swal.fire("Error", "Cannot delete note", "error");
        }
    };

    return (
        <div className="container py-5" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f9f9f9, #e0f7fa)' }}>
            <header className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="mb-0" style={{ textShadow: '1px 1px 3px #aaa' }}>{editNote ? '✏️ Edit Your Note' : '📝 My Notes'}</h2>
                <button 
                    className="btn btn-danger shadow-lg" 
                    onClick={handleLogout} 
                    style={{ borderRadius: '12px', transform: 'translateZ(5px)' }}
                >
                    Logout
                </button>
            </header>

            <div className="input-group mb-4" style={{ perspective: '800px' }}>
                <input
                    type="text"
                    className="form-control shadow-sm"
                    placeholder={editNote ? 'Edit note title/content' : 'Enter new note'}
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    style={{ borderRadius: '12px', transform: 'translateZ(5px)', transition: '0.3s' }}
                    onFocus={(e) => (e.target.style.boxShadow = '0 0 12px rgba(0,123,255,0.6)')}
                    onBlur={(e) => (e.target.style.boxShadow = '0 0 5px rgba(0,0,0,0.1)')}
                />
                <button 
                    className={`btn ${editNote ? 'btn-warning' : 'btn-primary'} ms-2 shadow-lg`} 
                    onClick={handleCreateOrUpdate} 
                    style={{ borderRadius: '12px', transform: 'translateZ(5px)' }}
                >
                    {editNote ? '💾 Save Changes' : '✨ Add Note'}
                </button>
                {editNote && (
                    <button 
                        className="btn btn-secondary ms-2 shadow-lg" 
                        onClick={() => { setEditNote(null); setNewNote(''); }} 
                        style={{ borderRadius: '12px', transform: 'translateZ(5px)' }}
                    >
                        Cancel Edit
                    </button>
                )}
            </div>

            <ul className="list-group">
                {notes.map((note) => (
                    <li 
                        key={note._id} 
                        className="list-group-item d-flex justify-content-between align-items-center shadow-sm mb-3"
                        style={{ borderRadius: '12px', transform: 'translateZ(3px)', transition: '0.3s' }}
                        onMouseEnter={e => e.currentTarget.style.transform='translateZ(8px)'}
                        onMouseLeave={e => e.currentTarget.style.transform='translateZ(3px)'}
                    >
                        <div>
                            <strong>{note.title}:</strong> {note.content}
                        </div>
                        <div>
                            <button className="btn btn-warning btn-sm me-2" onClick={() => startEdit(note)}>Edit</button>
                            <button className="btn btn-danger btn-sm" onClick={() => deleteNote(note._id)}>Delete</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
