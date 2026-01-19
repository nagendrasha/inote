import React, { useContext } from "react";
import NotesContext from "../../context/NotesContext.jsx";

const Inote = () => {
  const { title, setTitle,content,setContent,handleNoteSave } = useContext(NotesContext);

  return (
    <div className="bg-gray-400 rounded-lg p-4 m-4">
      <input type="text" className="bg-white p-2 w-full rounded-lg mb-2"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="bg-white p-2 w-full rounded-lg"
        value={content}
        placeholder="Description"
        onChange={(e) => setContent(e.target.value)}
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
