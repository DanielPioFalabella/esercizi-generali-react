import { useState } from "react";
import "./Note.css"

const Note = () => {
    const [notes, setNotes] = useState([])
    const [newNotes, setNewNotes] = useState({title: "", content: ""})

    const handleForm = (e) => {
        e.preventDefault();

        const nuovaNota = {
            id: Date.now(),
            title: newNotes.title,
            content: newNotes.content,
            date: new Date(),
            updatedAt: Date()
        }

        setNotes([...notes, nuovaNota])
        setNewNotes({title: "", content: ""})
    }

    return (
        <>
            <div className="notes-container">
                {/* SIDEBAR */}
                <div className="side-bar">
                    <h3>Note</h3>
                    <div className="note-list-container">
                        {notes.map((note) => (
                            <div className="note-item" key={note.id}>
                                <p>{note.title}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* EDITOR NOTE */}
                <div className="editor-note">
                    <form onSubmit={handleForm}>
                        <input type="text"
                            placeholder="aggiungi un titolo"
                            value={newNotes.title}
                            onChange={(e) => setNewNotes({...newNotes, title:e.target.value})} />
                        <input type="text" 
                        placeholder="scrivi qualcosa"
                        value={newNotes.content}
                        onChange={(e) => setNewNotes({...newNotes, content:e.target.value})}/>
                        <button>aggiungi nota</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Note