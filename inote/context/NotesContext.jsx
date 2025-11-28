import { createContext, useState } from "react";

const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  const handleNoteSave = () => {
    if (!text.trim()) return;

    setNotes([...notes, text]);
    console.log("Note saved:", text);
    console.log("All notes:", [...notes, text]);
    setText(""); 
  };

  return (
    <NotesContext.Provider value={{ notes, text, setText, handleNoteSave }}>
      {children}
    </NotesContext.Provider>
  );
};

export default NotesContext;
