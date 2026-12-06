import * as Dialog from "@radix-ui/react-dialog";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Trash2, X } from "lucide-react";
import { CSSProperties } from "react";
import { getNoteStyle } from "../lib/note-style";

interface NoteCardProps {
  note: {
    id: string;
    date: Date;
    content: string;
  };
  onNoteDeleted: (id: string) => void;
  style?: CSSProperties;
}

export function NoteCard({ note, onNoteDeleted, style }: NoteCardProps) {
  const relativeDate = formatDistanceToNow(note.date, {
    locale: ptBR,
    addSuffix: true,
  });

  const colors = getNoteStyle(note.id);

  return (
    <Dialog.Root>
      <div style={style} className="relative animate-fade-up hover:z-10 focus-within:z-10">
        <Dialog.Trigger
          className={`relative flex size-full flex-col gap-2 rounded-sm p-5 pt-6 text-left shadow-[0_10px_20px_-8px_rgba(60,40,10,0.35)] outline-none transition duration-200 hover:rotate-0 hover:scale-[1.03] hover:shadow-[0_20px_30px_-10px_rgba(60,40,10,0.4)] focus-visible:rotate-0 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4ecd8] ${colors.paper} ${colors.text} ${colors.rotation}`}
        >
          <span className={`tape ${colors.tape}`} />

          <span className="font-hand text-xs font-light opacity-70">
            {relativeDate}
          </span>

          <p className="min-h-0 flex-1 overflow-hidden whitespace-pre-wrap break-words font-hand text-lg leading-7 [mask-image:linear-gradient(to_bottom,black_65%,transparent)]">
            {note.content}
          </p>
        </Dialog.Trigger>
      </div>

      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="dialog-content">
          <Dialog.Close className="dialog-close" aria-label="Fechar">
            <X className="size-5" />
          </Dialog.Close>

          <div className="flex flex-1 flex-col overflow-y-auto pl-16 pr-6">
            <Dialog.Title className="flex h-[4.5rem] items-end pb-2 font-hand text-sm text-stone-400">
              {relativeDate}
            </Dialog.Title>

            <Dialog.Description className="whitespace-pre-wrap break-words font-hand text-xl leading-8 text-stone-800">
              {note.content}
            </Dialog.Description>
          </div>

          <button
            type="button"
            onClick={() => onNoteDeleted(note.id)}
            className="group flex w-full items-center justify-center gap-2 border-t border-stone-200 bg-stone-50/90 py-4 font-hand text-lg text-stone-500 outline-none transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:bg-red-50"
          >
            <Trash2 className="size-4" />
            <span>
              Deseja{" "}
              <span className="text-red-600 group-hover:underline">
                arrancar essa nota
              </span>
              ?
            </span>
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
