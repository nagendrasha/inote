import "./App.css";
import Inote from "./components/Inote.jsx";
import { useContext } from "react";
import NotesContext from "../context/NotesContext.jsx";

function App() {
  const { notes } = useContext(NotesContext);
  return (
    <>
      <h1 className="text-2xl text-center text-purple-800">iNote</h1>

      <div className="flex flex-wrap">
        <Inote />
      </div>

      <div className="p-4">
        <h2 className="text-xl font-bold">Saved Notes</h2>

        {notes.map((note, index) => (
          <p key={index} className="bg-purple-100 p-2 rounded my-2">
            {note}
          </p>
        ))}
      </div>
    </>
  );
}

export default App;
