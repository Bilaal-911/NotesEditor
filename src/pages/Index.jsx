import { useState, useEffect } from "react";
import { NoteForm } from "@/components/NoteForm";
import { NoteCard } from "@/components/NoteCard";
import { StorageToggle } from "@/components/StorageToggle";
import { Note, getLocalNotes, addLocalNote, deleteLocalNote } from "@/lib/storage";
import { StickyNote } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isOnlineStorage, setIsOnlineStorage] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Load notes from local storage on mount
    const localNotes = getLocalNotes();
    setNotes(localNotes);
  }, []);

  const handleAddNote = (title: string, content: string) => {
    if (isOnlineStorage) {
      toast({
        title: "Cloud Storage Not Configured",
        description: "Please configure JSONBin API key. Using local storage for now.",
        variant: "destructive",
      });
      // Fall back to local storage
      const newNote = addLocalNote(title, content);
      setNotes([newNote, ...notes]);
    } else {
      const newNote = addLocalNote(title, content);
      setNotes([newNote, ...notes]);
      toast({
        title: "Note Created",
        description: "Your note has been saved successfully.",
      });
    }
  };

  const handleDeleteNote = (id: string) => {
    deleteLocalNote(id);
    setNotes(notes.filter((note) => note.id !== id));
    toast({
      title: "Note Deleted",
      description: "Your note has been removed.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="mb-8 text-center">
          <div className="inline-flex items-center gap-3 mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            <StickyNote className="h-10 w-10 text-primary" />
            <h1 className="text-5xl font-bold tracking-tight">NoteSpace</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Your personal space for thoughts, ideas, and inspiration
          </p>
        </header>

        {/* Storage Toggle */}
        <div className="flex justify-center mb-8">
          <StorageToggle
            isOnline={isOnlineStorage}
            onToggle={() => setIsOnlineStorage(!isOnlineStorage)}
          />
        </div>

        {/* Note Form */}
        <div className="mb-10 max-w-3xl mx-auto">
          <NoteForm onSubmit={handleAddNote} />
        </div>

        {/* Notes Grid */}
        {notes.length === 0 ? (
          <div className="text-center py-20">
            <StickyNote className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
            <h2 className="text-2xl font-semibold text-muted-foreground mb-2">
              No notes yet
            </h2>
            <p className="text-muted-foreground">
              Create your first note to get started
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                id={note.id}
                title={note.title}
                content={note.content}
                createdAt={note.createdAt}
                onDelete={handleDeleteNote}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
