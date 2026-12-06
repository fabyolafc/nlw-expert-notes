// Cores de post-it. A cor e a inclinação de cada nota vêm do id dela,
// então continuam as mesmas toda vez que a página carrega.
const palettes = [
  { paper: "bg-yellow-200", tape: "bg-amber-100/70", text: "text-yellow-950" },
  { paper: "bg-pink-200", tape: "bg-rose-50/70", text: "text-pink-950" },
  { paper: "bg-sky-200", tape: "bg-sky-50/70", text: "text-sky-950" },
  { paper: "bg-lime-200", tape: "bg-lime-50/70", text: "text-lime-950" },
  { paper: "bg-orange-200", tape: "bg-orange-50/70", text: "text-orange-950" },
  { paper: "bg-violet-200", tape: "bg-violet-50/70", text: "text-violet-950" },
];

const rotations = ["-rotate-2", "-rotate-1", "rotate-0", "rotate-1", "rotate-2"];

function hash(value: string) {
  let h = 0;
  for (let i = 0; i < value.length; i++) {
    h = (h * 31 + value.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function getNoteStyle(id: string) {
  const h = hash(id);
  return {
    ...palettes[h % palettes.length],
    rotation: rotations[Math.floor(h / palettes.length) % rotations.length],
  };
}
