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

    toast.success("Nota colada no mural!");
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
      <Dialog.Trigger className="group relative flex flex-col items-center justify-center gap-3 rounded-sm border-2 border-dashed border-stone-400/70 bg-white/40 p-5 text-center outline-none transition duration-200 hover:border-amber-500 hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4ecd8]">
        <span className="flex size-14 items-center justify-center rounded-full bg-amber-400 text-amber-950 shadow-md shadow-amber-900/20 transition-transform duration-200 group-hover:rotate-90 group-hover:scale-110">
          <Plus className="size-7" strokeWidth={2.5} />
        </span>

        <span className="font-script text-3xl font-bold text-stone-800">
          Nova nota
        </span>

        <p className="max-w-[16rem] font-hand text-sm leading-5 text-stone-500">
          Escreva ou grave em áudio, e a gente transforma em texto pra você.
        </p>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="dialog-content">
          <Dialog.Close className="dialog-close" aria-label="Fechar">
            <X className="size-5" />
          </Dialog.Close>

          <form className="flex flex-1 flex-col" onSubmit={handleSaveNote}>
            <div className="flex flex-1 flex-col pl-16 pr-6">
              <Dialog.Title className="flex h-[4.5rem] items-end pb-1 font-script text-3xl font-bold text-stone-800">
                Nova nota
              </Dialog.Title>

              {shouldShowOnboarding ? (
                <div className="flex flex-1 flex-col justify-center gap-5 pb-6">
                  <Dialog.Description className="font-hand text-lg text-stone-500">
                    Como você quer anotar?
                  </Dialog.Description>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={handleStartRecording}
                      className="group flex -rotate-1 flex-col items-center gap-2 rounded-sm bg-pink-200 p-6 text-pink-950 shadow-[0_8px_16px_-6px_rgba(60,40,10,0.35)] outline-none transition hover:rotate-0 hover:scale-105 focus-visible:ring-2 focus-visible:ring-amber-500"
                    >
                      <Mic className="size-8" />
                      <span className="font-hand text-lg">Gravar em áudio</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleStartEditor}
                      className="group flex rotate-1 flex-col items-center gap-2 rounded-sm bg-sky-200 p-6 text-sky-950 shadow-[0_8px_16px_-6px_rgba(60,40,10,0.35)] outline-none transition hover:rotate-0 hover:scale-105 focus-visible:ring-2 focus-visible:ring-amber-500"
                    >
                      <PencilLine className="size-8" />
                      <span className="font-hand text-lg">Escrever texto</span>
                    </button>
                  </div>
                </div>
              ) : (
                <textarea
                  autoFocus
                  placeholder={
                    isRecording ? "Fale algo..." : "Querido diário..."
                  }
                  className="flex-1 resize-none bg-transparent font-hand text-xl leading-8 text-stone-800 outline-none placeholder:text-stone-400"
                  onChange={handleContentChanged}
                  value={content}
                />
              )}
            </div>

            {isRecording ? (
              <button
                type="button"
                onClick={handleStopRecording}
                className="flex w-full items-center justify-center gap-3 border-t border-stone-200 bg-stone-800 py-4 font-hand text-lg text-stone-100 outline-none transition-colors hover:bg-stone-900"
              >
                <span className="relative flex size-3">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-500 opacity-75" />
                  <span className="relative inline-flex size-3 rounded-full bg-red-500" />
                </span>
                Gravando... clique para parar
                <Square className="size-3.5 fill-current" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={content === ""}
                className="w-full bg-amber-400 py-4 text-center font-hand text-lg font-bold text-amber-950 outline-none transition-colors hover:bg-amber-300 focus-visible:bg-amber-300 disabled:cursor-not-allowed disabled:bg-stone-200 disabled:font-normal disabled:text-stone-400"
              >
                Colar no mural
              </button>
            )}
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
