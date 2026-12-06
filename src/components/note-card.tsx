import * as Dialog from "@radix-ui/react-dialog";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Clock, Trash2, X } from "lucide-react";
import { CSSProperties } from "react";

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

  return (
    <Dialog.Root>
      <Dialog.Trigger
        style={style}
        className="group relative flex animate-fade-up flex-col gap-3 overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-800/60 p-5 text-left outline-none transition duration-200 hover:-translate-y-0.5 hover:border-slate-600 hover:bg-slate-800 hover:shadow-xl hover:shadow-black/30 focus-visible:ring-2 focus-visible:ring-lime-400"
      >
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
          <Clock className="size-3.5" />
          {relativeDate}
        </span>

        <p className="whitespace-pre-wrap text-sm leading-6 text-slate-300">
          {note.content}
        </p>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-900 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="dialog-content">
          <Dialog.Close className="dialog-close" aria-label="Fechar">
            <X className="size-5" />
          </Dialog.Close>

          <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-6">
            <Dialog.Title className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <Clock className="size-3.5" />
              {relativeDate}
            </Dialog.Title>

            <Dialog.Description className="whitespace-pre-wrap text-[15px] leading-7 text-slate-200">
              {note.content}
            </Dialog.Description>
          </div>

          <button
            type="button"
            onClick={() => onNoteDeleted(note.id)}
            className="group flex w-full items-center justify-center gap-2 border-t border-slate-700/60 bg-slate-900/60 py-4 text-sm font-medium text-slate-400 outline-none transition-colors hover:bg-red-500/10 hover:text-red-300 focus-visible:bg-red-500/10"
          >
            <Trash2 className="size-4" />
            <span>
              Deseja{" "}
              <span className="text-red-400 group-hover:underline">
                apagar essa nota
              </span>
              ?
            </span>
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
