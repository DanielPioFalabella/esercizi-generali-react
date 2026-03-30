import { useState } from "react";
import "./Note.css"

const Note = () => {
    const [notes, setNotes] = useState([])
    const [newNotes, setNewNotes] = useState({ title: "", content: "" })
    const [selectNoteId, setSelectNoteId] = useState()
    const [searchText, setSearchText] = useState("")

    // barra di ricerca della nota
    const filteredNote = notes.filter(note => note.title.toLowerCase().includes(searchText.toLowerCase()))

    // // searchBar
    // const searchBar = (e) => {
    //     e.preventDefault();
    // }

    // gestione form
    const handleForm = (e) => {
        e.preventDefault();

        const nuovaNota = {
            id: Date.now(),
            title: newNotes.title,
            content: newNotes.content,
            date: new Date(),
            updatedAt: new Date()
        }

        setNotes([...notes, nuovaNota])
        setNewNotes({ title: "", content: "" })
    }

    // selezione note
    const selectNote = notes.find((note) => note.id === selectNoteId)

    // modifica nota
    const modifyNote = (id, field, value) => {
        setNotes(notes.map((note) => note.id === id ?
            { ...note, [field]: value } : note));
    }

    // elimina nota
    const removeNote = (id) => {
        setNotes(notes.filter(note => note.id !== id))
    }
    

    return (
        <>
            <div className="notes-container">
                {/* SIDEBAR */}
                <div className="side-bar">
                    <h3>Note</h3>
                    <div>
                        <form>
                            <input className="search-bar-note input"
                                type="text" 
                                value={searchText}
                                placeholder="cerca nota"
                                onChange={(e) => setSearchText(e.target.value)}/>
                        </form>
                    </div>

                    <div className="note-list-container">
                        {filteredNote.map((note) => (
                            <div className="note-item" key={note.id}>
                                    <p className={`${note.id === selectNoteId ? "active" : "not-active"}`} 
                                    onClick={() => setSelectNoteId(note.id)}>{note.title}
                                    </p>
                                    <button className="btn btn-remove" onClick={() => removeNote(note.id)}>elimina</button>
                            </div>
                        ))}
                        <button className="btn btn-aggiungi btn-crea" onClick={() => setSelectNoteId(null)}>+</button>
                    </div>
                </div>

                {/* EDITOR NOTE */}
                <div className="editor-note">
                    <form onSubmit={handleForm}>
                        {/* aggiungere il ternario qui */}
                        <div className="editor-note-item">
                                {selectNote ? (
                                    <>
                                        <input className="note-item-title input"
                                            type="text"
                                            value={selectNote.title}
                                            onChange={(e) => modifyNote(selectNoteId, "title", e.target.value)} />

                                        <textarea className="note-item-text input"
                                            value={selectNote.content}
                                            onChange={(e) => modifyNote(selectNoteId, "content", e.target.value)} />
                                        {/* <button className="btn btn-aggiungi">modifica nota</button> */}
                                    </>
                                ) : (
                                    <>
                                        <input className="note-item-title input"
                                            type="text"
                                            placeholder="aggiungi un titolo"
                                            value={newNotes.title}
                                            onChange={(e) => setNewNotes({ ...newNotes, title: e.target.value })} />

                                        <textarea className="note-item-text input"
                                            type="text"
                                            placeholder="scrivi qualcosa"
                                            value={newNotes.content}
                                            onChange={(e) => setNewNotes({ ...newNotes, content: e.target.value })}
                                        />
                                        <button className="btn btn-aggiungi">aggiungi nota</button>
                                    </>
                                )}
                        </div>
                            
                    </form>
                </div>
            </div>
        </>
    )
}

export default Note