export default function NoteCard({ note, deleteNote }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-md">
      <h2 className="text-xl font-semibold">{note.title}</h2>
      <p className="text-gray-600 mt-1 whitespace-pre-line">{note.body}</p>
      <p className="text-xs text-gray-400 mt-2">{note.date}</p>
      <button
        onClick={() => deleteNote(note.id)}
        className="mt-3 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
      >
        Delete
      </button>
    </div>
  );
}
