import Task from "./pages/Task";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Esercizi from "./pages/Esercizi";
import DefaultLayout from "./layouts/DefaultLayout";
import Note from "./pages/Note";

const App = () => {

return(
  <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DefaultLayout/>}>
          <Route index element={<Home/>}/>
          <Route path="/task" element={<Task/>}/>
          <Route path="/notes" element={<Note/>}/>
          <Route path="/esercizi" element={<Esercizi/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  </>
)
}

export default App