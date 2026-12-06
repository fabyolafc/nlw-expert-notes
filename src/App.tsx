import { ChangeEvent, useState } from "react";
import { Github, Search } from "lucide-react";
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
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            className="size-12 -rotate-6 rounded-md bg-yellow-200 object-contain p-1 shadow-md shadow-stone-900/15"
            src="https://i.imgur.com/zF0i72a.png"
            alt=""
          />
          <div>
            <h1 className="font-script text-5xl font-bold leading-none text-stone-800">
              expert notes
            </h1>
            <p className="mt-1 font-hand text-sm text-stone-500">
              suas ideias, em texto ou áudio
            </p>
          </div>
        </div>

        <span className="rotate-2 rounded-sm bg-pink-200 px-3 py-1 font-hand text-sm text-pink-950 shadow-sm shadow-stone-900/10">
          {noteCountLabel} no mural
        </span>
      </header>

      <form
        className="mt-10"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="group flex items-center gap-3 border-b-2 border-dashed border-stone-400/70 pb-2 transition-colors focus-within:border-amber-500">
          <Search className="size-6 shrink-0 text-stone-400 transition-colors group-focus-within:text-amber-600" />
          <input
            type="text"
            placeholder="Busque em suas notas..."
            aria-label="Buscar notas"
            className="w-full bg-transparent font-hand text-2xl text-stone-800 outline-none placeholder:text-stone-400 md:text-3xl"
            onChange={handleSearch}
            value={search}
          />
        </label>
      </form>

      <main className="mt-12 grid auto-rows-[250px] grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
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
          <div className="flex items-center justify-center p-6 text-center sm:col-span-1 lg:col-span-2">
            <p className="font-hand text-xl text-stone-500">
              Nenhuma nota com{" "}
              <span className="bg-yellow-200/80 px-1 text-stone-800">
                "{search}"
              </span>{" "}
              por aqui...
            </p>
          </div>
        )}
      </main>

      <footer className="mt-auto pt-20 text-center">
        <a
          href="https://github.com/fabyolafc"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-hand text-base text-stone-500 transition-colors hover:text-stone-800"
        >
          <Github className="size-4" />
          &copy; Fabyola Campos
        </a>
      </footer>
    </div>
  );
}
