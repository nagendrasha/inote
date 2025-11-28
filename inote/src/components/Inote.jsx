import React, { useContext } from "react";
import NotesContext from "../../context/NotesContext.jsx";

const Inote = () => {
  const { text, setText, handleNoteSave } = useContext(NotesContext);

  return (
    <div className="bg-amber-400 rounded-lg p-4 m-4">
      <textarea
        className="bg-white p-2 w-full"
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>

      <button
        className="bg-green-500 rounded-lg px-2 py-1 mt-2 text-white hover:bg-green-700"
        onClick={handleNoteSave}
      >
        Save
      </button>
    </div>
  );
};

export default Inote;
