import { ChangeEvent, useState } from "react";
import { Github, Search, StickyNote } from "lucide-react";
import { NewNoteCard } from "./components/new-note-card";
import { NoteCard } from "./components/note-card";

interface Note {
  id: string;
  date: Date;
  content: string;
}

export function App() {
  const [search, setSearch] = useState("");
  const [notes, setNotes] = useState<Note[]>(() => {
    const notesOnStorage = localStorage.getItem("notes");

    if (notesOnStorage) {
      return JSON.parse(notesOnStorage);
    }

    return [];
  });

  function onNoteCreated(content: string) {
    const newNote = {
      id: crypto.randomUUID(),
      date: new Date(),
      content,
    };

    const notesArray = [newNote, ...notes];

    setNotes(notesArray);

    localStorage.setItem("notes", JSON.stringify(notesArray));
  }

  function onNoteDeleted(id: string) {
    const notesArray = notes.filter((note) => {
      return note.id !== id;
    });

    setNotes(notesArray);

    localStorage.setItem("notes", JSON.stringify(notesArray));
  }

  function handleSearch(event: ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  const filteredNotes =
    search !== ""
      ? notes.filter((note) =>
          note.content.toLocaleLowerCase().includes(search.toLocaleLowerCase())
        )
      : notes;

  const noteCountLabel =
    notes.length === 1 ? "1 nota" : `${notes.length} notas`;

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-5 py-10 md:py-14">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            className="size-11 rounded-xl object-contain"
            src="https://i.imgur.com/zF0i72a.png"
            alt=""
          />
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-slate-50">
              expert notes
            </h1>
            <p className="text-xs text-slate-400">
              Suas ideias, em texto ou áudio
            </p>
          </div>
        </div>

        <span className="rounded-full border border-slate-700/70 bg-slate-800/60 px-3 py-1 text-xs font-medium text-slate-300">
          {noteCountLabel}
        </span>
      </header>

      <form
        className="mt-10"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="group flex items-center gap-3 rounded-2xl border border-slate-700/60 bg-slate-800/40 px-5 py-4 transition focus-within:border-lime-400/60 focus-within:bg-slate-800/70 focus-within:ring-4 focus-within:ring-lime-400/10">
          <Search className="size-6 shrink-0 text-slate-500 transition-colors group-focus-within:text-lime-400" />
          <input
            type="text"
            placeholder="Busque em suas notas..."
            aria-label="Buscar notas"
            className="w-full bg-transparent text-xl font-medium tracking-tight text-slate-100 outline-none placeholder:text-slate-500 md:text-2xl"
            onChange={handleSearch}
            value={search}
          />
        </label>
      </form>

      <main className="mt-8 grid auto-rows-[250px] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <NewNoteCard onNoteCreated={onNoteCreated} />

        {filteredNotes.map((note, index) => (
          <NoteCard
            key={note.id}
            note={note}
            onNoteDeleted={onNoteDeleted}
            style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
          />
        ))}

        {search !== "" && filteredNotes.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-700 p-6 text-center md:col-span-1 lg:col-span-2">
            <StickyNote className="size-8 text-slate-600" />
            <p className="text-sm text-slate-400">
              Nenhuma nota encontrada para{" "}
              <span className="font-medium text-slate-200">"{search}"</span>
            </p>
          </div>
        )}
      </main>

      <footer className="mt-auto pt-16 text-center text-sm text-slate-500">
        <a
          href="https://github.com/fabyolafc"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 transition-colors hover:bg-slate-800/60 hover:text-slate-200"
        >
          <Github className="size-4" />
          &copy; Fabyola Campos
        </a>
      </footer>
    </div>
  );
}
