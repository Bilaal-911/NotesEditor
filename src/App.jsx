import { useState, useEffect } from "react";
import axios from "axios";
import NoteEditor from "./components/NoteEditor";
import NoteCard from "./components/NoteCard";

const JSONBIN_API = "https://api.jsonbin.io/v3/b";
const MASTER_KEY = "<YOUR_JSONBIN_MASTER_KEY>";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [mode, setMode] = useState("local"); // 'local' or 'json'

  useEffect(() => {
    if (mode === "local") {
      const saved = localStorage.getItem("notescape_notes");
      if (saved) setNotes(JSON.parse(saved));
    } else {
      fetchJSONNotes();
    }
  }, [mode]);

  useEffect(() => {
    if (mode === "local") {
      localStorage.setItem("notescape_notes", JSON.stringify(notes));
    }
  }, [notes]);

  async function fetchJSONNotes() {
    try {
      const res = await axios.get(`$$2a$10$RRbc5vQlU/BD2PoktJijcO8XlfBePnH1JgL4EUf/9VGJ1uoGkC83W/<BIN_ID>/latest`, {
        headers: { "X-Master-Key": MASTER_KEY },
      });
      setNotes(res.data.record.notes || []);
    } catch {
      console.error("Error fetching JSON data");
    }
  }

  async function saveJSONNotes(updated) {
    try {
      await axios.put(
        `$$2a$10$RRbc5vQlU/BD2PoktJijcO8XlfBePnH1JgL4EUf/9VGJ1uoGkC83W/<BIN_ID>`,
        { notes: updated },
        { headers: { "Content-Type": "application/json", "X-Master-Key": MASTER_KEY } }
      );
    } catch {
      console.error("Error saving JSON data");
    }
  }

  function addNote(note) {
    const updated = [...notes, note];
    setNotes(updated);
    if (mode === "json") saveJSONNotes(updated);
  }

  function deleteNote(id) {
    const updated = notes.filter((n) => n.id !== id);
    setNotes(updated);
    if (mode === "json") saveJSONNotes(updated);
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">📝 NoteSpace</h1>
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setMode("local")}
          className={`px-4 py-2 rounded-lg ${mode === "local" ? "bg-blue-600 text-white" : "bg-gray-300"}`}
        >
          Local Mode
        </button>
        <button
          onClick={() => setMode("json")}
          className={`px-4 py-2 rounded-lg ${mode === "json" ? "bg-blue-600 text-white" : "bg-gray-300"}`}
        >
          JSON Cloud
        </button>
      </div>

      <NoteEditor addNote={addNote} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {notes.map((n) => (
          <NoteCard key={n.id} note={n} deleteNote={deleteNote} />
        ))}
      </div>
    </div>
  );
}
