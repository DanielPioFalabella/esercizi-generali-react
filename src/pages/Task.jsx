import { useState, useEffect } from "react"

const Task = () => {
    const [tasks, setTasks] = useState([])
    const [newTask, setNewTask] = useState("")
    const [searchText, setSearchText] = useState("")
    const [editingTaskId, setEditingTaskId] = useState(null)
    const [editingTaskText, setEditingTaskText] = useState("")
    const [filterStatus, setFilterStatus] = useState("mostra tutto")
    const [showFilter, setShowFilter] = useState(false)

    // local storage
    useEffect(() => {
        const savedStorage = JSON.parse(localStorage.getItem("tasks")) || []
        setTasks(savedStorage)
    }, [])

    useEffect(() => {
        console.log("Salvo tasks su localStorage:", tasks)
        localStorage.setItem("tasks", JSON.stringify(tasks))
    }, [tasks])

    const handleForm = (e) => {
        e.preventDefault();
        const nuovoTask = {
            "id": Date.now(),
            "title": newTask,
            "completed": false
        }
        setTasks([...tasks, nuovoTask])
        setNewTask("")
    }

    // logica per la barra di ricerca
    const tasksFiltrati = tasks.filter((task) => task.title.toLowerCase().includes(searchText.toLowerCase()))
        .filter(task => {
            if (filterStatus === "completati") return task.completed;
            if (filterStatus === "da fare") return !task.completed;
            else return true
        }).sort((taskA, taskB) => {
            if(taskA.completed !== taskB.completed) {
                return taskA.completed - taskB.completed
            } 
            // se voglio attivare l'ordinamento alfabetico attivo sotto
            // return taskA.title.localeCompare(taskB.title);
        })

    // barra di ricerca task
    const searchBar = (e) => {
        e.preventDefault();
    }

    // tasto di rimozione task
    const removeTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id))
    }

    // tasto di completamento task
    const completedTask = (id) => {
        setTasks(tasks.map((task) => {
            if (task.id === id) return { ...task, "completed": !task.completed }
            else return task
        }))
    }

    // task di modifica task
    const modifyTask = () => {
        setTasks(tasks.map((task) => task.id === editingTaskId ?
            { ...task, "title": editingTaskText } : task));

        setEditingTaskId(null)
    }

    return (
        <div className="task-container">
            <main>
                {/* search bar */}
                <form onSubmit={searchBar} >
                    <div className="search-bar-container">
                        <input type="text"
                            className="search-bar-task search-bar input-task"
                            value={searchText}
                            placeholder="cerca task"
                            onChange={(e) => setSearchText(e.target.value)} />
                        <button className="btn btn-cerca">cerca</button>
                        <button className="btn btn-cerca" onClick={() => setShowFilter(!showFilter)}>filtri</button>
                    </div>

                    {showFilter && (
                        <div className="filter-options">
                            <button className={`${filterStatus === "mostra tutto" ? "btn btn-filter filter-active" : "btn btn-filter"}`} onClick={() => setFilterStatus("mostra tutto")}>mostra tutto</button>
                            <button className={`${filterStatus === "completati" ? "btn btn-filter filter-active" : "btn btn-filter"}`} onClick={() => setFilterStatus("completati")}>completati</button>
                            <button className={`${filterStatus === "da fare" ? "btn btn-filter filter-active" : "btn btn-filter"}`} onClick={() => setFilterStatus("da fare")}>da fare</button>
                        </div>
                    )}
                </form>

                {/* aggiunta task */}
                <form onSubmit={handleForm}>
                    <div className="add-task-container">
                        <button className="btn btn-remove bg-red" type="button" onClick={() => setTasks([])}>svuota tutto</button>
                        <input type="text"
                            value={newTask}
                            placeholder="aggiungi un task"
                            onChange={(e) => setNewTask(e.target.value)} 
                            className="search-bar input-task"/>
                        <button className="btn btn-aggiungi">aggiungi</button>
                        <button className="btn btn-remove bg-red" type="button" onClick={() => setTasks(tasks.filter(task => task.completed === false))}>elimina completati</button>
                    </div>
                </form>

                <ul>
                    {tasksFiltrati.map((task) => (
                        <li className={`${task.completed ? "completed" : "not-completed"} list-task-container list-item`} key={task.id}>
                            {editingTaskId === task.id ? (
                                <>
                                    {/* modifica task */}
                                    <input
                                        value={editingTaskText}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") { modifyTask(editingTaskId) }
                                            else if (e.key === "Escape") { setEditingTaskId(null), setEditingTaskText("") }
                                        }}
                                        onChange={(e) => setEditingTaskText(e.target.value)}
                                        className="search-bar"
                                    />
                                    <button className="btn btn-completato" onClick={() => modifyTask(task.id)}>salva</button>
                                </>
                            ) : (
                                <>
                                    <p className="singol-task">{task.title}</p>

                                    <div className="list-item">
                                        <button className="btn btn-completato" onClick={() => completedTask(task.id)}>completato</button>
                                        <button className="btn btn-remove" onClick={() => removeTask(task.id)}>elimina</button>
                                        <button className="btn btn-modify"
                                            onClick={() => { setEditingTaskId(task.id); setEditingTaskText(task.title) }}>modifica</button>
                                    </div>
                                </>
                            )}
                        </li>))}
                </ul>

                {/* contatore task */}
                <div className="container-counter bg-aliceblu">
                    <p>totale task: <strong>{tasks.length}</strong></p>
                    <p>completati: <strong>{tasks.filter(task => task.completed === true).length}</strong></p>
                    <p>da fare: <strong>{tasks.filter(task => !task.completed).length}</strong></p>
                </div>
            </main>
        </div>
    )
}

export default Task