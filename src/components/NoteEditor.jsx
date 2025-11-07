import { useState } from "react";

export default function NoteEditor({ addNote }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title && !body) return;
    addNote({ id: Date.now(), title, body, date: new Date().toLocaleString() });
    setTitle("");
    setBody("");
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow-md max-w-xl mx-auto">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border-b-2 border-gray-300 mb-2 p-1 text-lg outline-none"
      />
      <textarea
        placeholder="Write your note..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
        className="w-full border border-gray-300 rounded-lg p-2 h-28 outline-none"
      />
      <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
        Add Note
      </button>
    </form>
  );
}
