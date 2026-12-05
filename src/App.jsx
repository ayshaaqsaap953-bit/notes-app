import { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";
import SearchBar from "./components/SearchBar";
import ColorPicker from "./components/ColorPicker";

function App() {
const [notes, setNotes] = useState([]);
const [isLoaded, setIsLoaded] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedColor, setSelectedColor] = useState("yellow");
  const [editingNote, setEditingNote] = useState(null);
  const [showArchived, setShowArchived] = useState(false);
  const [sortOrder, setSortOrder] = useState("newest");

  // Load notes
useEffect(() => {
  const savedNotes = localStorage.getItem("notes");

  if (savedNotes) {
    setNotes(JSON.parse(savedNotes));
  }

  setIsLoaded(true);
}, []);

  // Save notes
useEffect(() => {
  if (isLoaded) {
    localStorage.setItem("notes", JSON.stringify(notes));
  }
}, [notes, isLoaded]);

  // Add note
 function addNote(title, content) {
  const duplicate = notes.some(
    (note) =>
      note.title.toLowerCase() === title.toLowerCase() &&
      note.content.toLowerCase() === content.toLowerCase()
  );

  if (duplicate) {
    alert("This note already exists");
    return;
  }

  const newNote = {
    id: Date.now(),
    title: title,
    content: content,
    color: selectedColor,
    archived: false,
    createdAt: new Date().toLocaleString(),
    createdTime: Date.now(),
    updatedAt: new Date().toLocaleString(),
  };

  setNotes([...notes, newNote]);
}
  // Delete note
  function deleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  // Edit note
  function editNote(note) {
    setEditingNote(note);
    setSelectedColor(note.color);
  }

  // Update note
  function updateNote(title, content) {
    const updatedNotes = notes.map((note) => {
      if (note.id === editingNote.id) {
        return {
          ...note,
          title: title,
          content: content,
          color: selectedColor,
          updatedAt: new Date().toLocaleString(),
        };
      }

      return note;
    });

    setNotes(updatedNotes);
    setEditingNote(null);
  }

  // Archive / Unarchive
  function toggleArchive(id) {
    const updatedNotes = notes.map((note) => {
      if (note.id === id) {
        return {
          ...note,
          archived: !note.archived,
          updatedAt: new Date().toLocaleString(),
        };
      }

      return note;
    });

    setNotes(updatedNotes);
  }

  // Search title only
  const filteredNotes = notes.filter((note) => {
    return note.title.toLowerCase().includes(search.toLowerCase());
  });

  // Sort notes
  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (sortOrder === "newest") {
      return b.createdTime - a.createdTime;
    }

    return a.createdTime - b.createdTime;
  });

  // Show active or archived notes
  const displayedNotes = sortedNotes.filter((note) => {
    return showArchived ? note.archived : !note.archived;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-4">

      {/* Heading */}
      <h1 className="text-3xl font-bold text-center mb-6">
        {showArchived ? "Archived Notes" : "My Notes"}
      </h1>

      {/* Note Form */}
      {!showArchived && (
        <NoteForm
          addNote={addNote}
          updateNote={updateNote}
          editingNote={editingNote}
          cancelEdit={() => setEditingNote(null)}
        />
      )}

      {/* Color Picker */}
      {!showArchived && (
        <ColorPicker
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
        />
      )}

      {/* Search and Sort */}
      <div className="max-w-xl mx-auto mt-6 flex gap-2">

        <div className="flex-1">
          <SearchBar
            search={search}
            setSearch={setSearch}
          />
        </div>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border bg-white rounded-lg px-3"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>

      </div>

      {/* Saved Notes */}
      <div className="max-w-6xl mx-auto mt-6">

        {displayedNotes.length === 0 ? (
          <p className="text-center text-gray-500">
            {search
              ? "No matching notes found."
              : showArchived
              ? "No archived notes."
              : "No notes yet."}
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

            {displayedNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                deleteNote={deleteNote}
                editNote={editNote}
                toggleArchive={toggleArchive}
              />
            ))}

          </div>
        )}

      </div>

      {/* Archive button */}
      <div className="max-w-xl mx-auto mt-8">

        <button
          onClick={() => {
            setShowArchived(!showArchived);
            setSearch("");
            setEditingNote(null);
          }}
          className="w-full bg-purple-500 text-white px-4 py-3 rounded-lg"
        >
          {showArchived ? "Back to My Notes" : "Open Archive"}
        </button>

      </div>

    </div>
  );
}

export default App;