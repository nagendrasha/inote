import { createContext, useEffect, useState } from "react";

const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // const handleNoteSave = () => {
  //   if (!text.trim()) return;

  //   setNotes([...notes, text]);
  //   console.log("Note saved:", text);
  //   console.log("All notes:", [...notes, text]);
  //   setText("");
  // };

  const handleNoteSave = async () => {
    if (!title.trim()) return;

    try {
      const response = await fetch("http://localhost:3000/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content }),
      });

      const data = await response.json();

      setNotes([...notes, data]); // push API response
      console.log("Note saved:", data);
      setTitle("");
      setContent("");
    } catch (error) {
      console.error("Error saving note:", error);
    }
  };


  const getNotes = async () => {
    try {
      const response = await fetch("http://localhost:3000/notes");
      const data = await response.json();
      setNotes(data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  useEffect(() => {
    getNotes();
  }, []);

  return (
    <NotesContext.Provider
      value={{ notes, title, setTitle, content, setContent, handleNoteSave }}
    >
      {children}
    </NotesContext.Provider>
  );
};

export default NotesContext;
