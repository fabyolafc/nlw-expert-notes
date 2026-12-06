import * as Dialog from "@radix-ui/react-dialog";
import { Mic, PencilLine, Plus, Square, X } from "lucide-react";
import { ChangeEvent, FormEvent, useState } from "react";
import { toast } from "sonner";

interface NewNoteProps {
  onNoteCreated: (content: string) => void;
}

const SpeechRecognitionAPI =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const speechRecognition = new SpeechRecognitionAPI();

export function NewNoteCard({ onNoteCreated }: NewNoteProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [shouldShowOnboarding, setShouldShowOnboarding] = useState(true);
  const [content, setContent] = useState("");

  function handleStartEditor() {
    setShouldShowOnboarding(false);
  }

  function handleContentChanged(event: ChangeEvent<HTMLTextAreaElement>) {
    setContent(event.target.value);

    if (event.target.value === "") {
      setShouldShowOnboarding(true);
    }
  }

  function handleSaveNote(event: FormEvent) {
    event.preventDefault();

    if (content === "") {
      return;
    }

    onNoteCreated(content);

    setContent("");
    setShouldShowOnboarding(true);

    toast.success("Nota criada com sucesso!");
  }

  function handleStartRecording() {
    const isSpeechRecognitionAPIAvailable =
      "SpeechRecognition" in window || "webkitSpeechRecognition" in window;

    if (!isSpeechRecognitionAPIAvailable) {
      alert("Infelizmente seu navegador não suporta a API de gravação!");
      return;
    }

    setIsRecording(true);
    setShouldShowOnboarding(false);

    speechRecognition.lang = "pt-BR";
    speechRecognition.continuous = true;
    speechRecognition.maxAlternatives = 1;
    speechRecognition.interimResults = true;

    speechRecognition.onresult = (event) => {
      const transcription = Array.from(event.results).reduce((text, result) => {
        return text.concat(result[0].transcript);
      }, "");

      setContent(transcription);
    };

    speechRecognition.onerror = (event) => {
      console.error(event);
    };

    speechRecognition.start();
  }

  function handleStopRecording() {
    setIsRecording(false);

    if (speechRecognition !== null) {
      speechRecognition.stop();
    }
  }

  return (
    <Dialog.Root>
      <Dialog.Trigger className="group relative flex flex-col gap-3 overflow-hidden rounded-2xl border border-lime-400/20 bg-gradient-to-br from-lime-400/[0.12] via-slate-800/80 to-slate-800/60 p-5 text-left outline-none transition duration-200 hover:-translate-y-0.5 hover:border-lime-400/40 hover:shadow-xl hover:shadow-lime-950/40 focus-visible:ring-2 focus-visible:ring-lime-400">
        <span className="flex size-10 items-center justify-center rounded-xl bg-lime-400 text-lime-950 shadow-lg shadow-lime-400/20 transition-transform duration-200 group-hover:rotate-90">
          <Plus className="size-5" strokeWidth={2.5} />
        </span>

        <span className="mt-2 text-base font-semibold text-slate-50">
          Adicionar nota
        </span>

        <p className="text-sm leading-6 text-slate-400">
          Grave uma nota em áudio que será convertida para texto
          automaticamente.
        </p>

        <Mic className="pointer-events-none absolute -bottom-6 -right-6 size-32 text-lime-400/[0.06] transition-colors group-hover:text-lime-400/10" />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="dialog-content">
          <Dialog.Close className="dialog-close" aria-label="Fechar">
            <X className="size-5" />
          </Dialog.Close>

          <form className="flex flex-1 flex-col" onSubmit={handleSaveNote}>
            <div className="flex flex-1 flex-col gap-4 p-6">
              <Dialog.Title className="text-base font-semibold text-slate-50">
                Adicionar nota
              </Dialog.Title>

              {shouldShowOnboarding ? (
                <div className="flex flex-1 flex-col justify-center gap-4">
                  <Dialog.Description className="text-center text-sm text-slate-400">
                    Como você quer criar sua nota?
                  </Dialog.Description>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={handleStartRecording}
                      className="group flex flex-col items-center gap-3 rounded-xl border border-slate-700 bg-slate-900/40 p-6 outline-none transition hover:border-lime-400/50 hover:bg-lime-400/5 focus-visible:ring-2 focus-visible:ring-lime-400"
                    >
                      <span className="flex size-12 items-center justify-center rounded-full bg-lime-400/10 text-lime-400 transition group-hover:bg-lime-400 group-hover:text-lime-950">
                        <Mic className="size-6" />
                      </span>
                      <span className="text-sm font-medium text-slate-200">
                        Gravar em áudio
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleStartEditor}
                      className="group flex flex-col items-center gap-3 rounded-xl border border-slate-700 bg-slate-900/40 p-6 outline-none transition hover:border-sky-400/50 hover:bg-sky-400/5 focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <span className="flex size-12 items-center justify-center rounded-full bg-sky-400/10 text-sky-400 transition group-hover:bg-sky-400 group-hover:text-sky-950">
                        <PencilLine className="size-6" />
                      </span>
                      <span className="text-sm font-medium text-slate-200">
                        Escrever texto
                      </span>
                    </button>
                  </div>
                </div>
              ) : (
                <textarea
                  autoFocus
                  placeholder={
                    isRecording ? "Fale algo..." : "Comece a escrever..."
                  }
                  className="flex-1 resize-none bg-transparent text-[15px] leading-7 text-slate-200 outline-none placeholder:text-slate-500"
                  onChange={handleContentChanged}
                  value={content}
                />
              )}
            </div>

            {isRecording ? (
              <button
                type="button"
                onClick={handleStopRecording}
                className="flex w-full items-center justify-center gap-3 border-t border-slate-700/60 bg-slate-900 py-4 text-sm font-medium text-slate-300 outline-none transition-colors hover:text-slate-100"
              >
                <span className="relative flex size-3">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-500 opacity-75" />
                  <span className="relative inline-flex size-3 rounded-full bg-red-500" />
                </span>
                Gravando... clique para interromper
                <Square className="size-3.5 fill-current" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={content === ""}
                className="w-full bg-lime-400 py-4 text-center text-sm font-semibold text-lime-950 outline-none transition-colors hover:bg-lime-300 focus-visible:bg-lime-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
              >
                Salvar nota
              </button>
            )}
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
