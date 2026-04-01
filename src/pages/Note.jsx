import { useEffect, useState } from "react";
import "./Note.css"

const Note = () => {
    const [notes, setNotes] = useState([])
    const [newNotes, setNewNotes] = useState({ title: "", content: "" })
    const [selectNoteId, setSelectNoteId] = useState()
    const [searchText, setSearchText] = useState("")
    const [openNotes, setOpenNotes] = useState([])
    const [darkMode, setDarkMode] = useState(false)

    // local storage
    useEffect(() => {
        const savedStorage = JSON.parse(localStorage.getItem("notes")) || []
        setNotes(savedStorage)
    }, [])

    useEffect(() => {
        console.log("salvato correttamente in localstorage:", notes)
        localStorage.setItem("notes", JSON.stringify(notes))
    }, [notes])

    // barra di ricerca della nota
    const filteredNote = notes.filter(note => note.title.toLowerCase().includes(searchText.toLowerCase())
    ).sort((noteA, noteB) => new Date(noteB.updatedAt) - new Date(noteA.updatedAt))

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
            createdAt: new Date(),
            updatedAt: new Date()
        }

        setNotes([...notes, nuovaNota])
        setNewNotes({ title: "", content: "" })
    }

    // selezione note
    const selectNote = notes.find((note) => note.id === selectNoteId)

    // modifica nota
    const modifyNote = (id, field, value) => {
        setNotes(prevNotes => prevNotes.map((note) => note.id === id ?
            { ...note, [field]: value, updatedAt: new Date() } : note));
    }

    // elimina nota
    const removeNote = (id) => {
        setNotes(notes.filter(note => note.id !== id))
    }

    // mostrare il content della nota
    const showContent = (id) => {
        // if (openNotes.includes(id)) {
        //     setOpenNotes(openNotes.filter(noteId => noteId !== id))
        // } else {
        //     setOpenNotes([...openNotes, id])
        // }

        setOpenNotes(prev => prev.includes(id) ? prev.filter(noteId => noteId !== id) : [...prev, id])
    }

    // dark mode
    const toggleDarkMode = () => setDarkMode(!darkMode);


    return (
        <>
            <div className={`notes-container ${darkMode ? "dark" : "not-dark"}`}>
                {/* SIDEBAR */}
                <div className="side-bar">
                    <h3>Note</h3>
                    <div>
                        <form>
                            <input className="search-bar-note input"
                                type="text"
                                value={searchText}
                                placeholder="cerca nota"
                                onChange={(e) => setSearchText(e.target.value)} />
                        </form>
                    </div>

                    <div className="note-list-container">
                        {filteredNote.map((note) => (
                            <div className="note-item-container" key={note.id}>
                                <div className={`${note.id === selectNoteId ? "actived" : "not-actived"} note-item`}>
                                    <p className={`${note.id === selectNoteId ? "active" : "not-active"}`}
                                        onClick={() => setSelectNoteId(note.id)}>{note.title}
                                    </p>

                                    <div className="note-item-dx">
                                        <p className="note-date">{new Date(note.createdAt).toLocaleString().slice(0, 17)}</p>
                                        <button className="btn btn-remove" onClick={() => removeNote(note.id)}>elimina</button>
                                        <button className={`${openNotes.includes(note.id) ? "btn-actived" : "btn-not-active"} btn btn-open`} onClick={() => showContent(note.id)}>apri</button>
                                    </div>
                                </div>
                                {openNotes.includes(note.id) && (
                                    <p className={`${note.id === selectNoteId ? "actived" : "not-actived"} content`}>{note.content.slice(0, 60)}...</p>
                                )}
                            </div>

                        ))}
                        <button className="btn btn-aggiungi btn-crea" onClick={() => setSelectNoteId(null)}>+</button>
                    </div>
                </div>

                {/* EDITOR NOTE */}
                <div className="editor-note">
                    {/* btn dark mode */}
                    <button className="btn btn-toggle-darkmode" onClick={toggleDarkMode}>{darkMode ? "Light Mode" : "Dark Mode"}</button>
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
                                    <button className="btn btn-aggiungi add-note">aggiungi nota</button>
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