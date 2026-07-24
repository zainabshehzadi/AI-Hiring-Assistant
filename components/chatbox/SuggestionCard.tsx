"use client";

type Props = {
  text: string;
  onClick: (message: string) => void;
};

export default function SuggestionCard({
  text,
  onClick,
}: Props) {
  return (
    <button
      onClick={() => onClick(text)}
      className="
        rounded-xl
        border
        border-slate-700
        bg-slate-900
        p-4
        text-left
        transition-all
        duration-200
        hover:border-cyan-500
        hover:bg-slate-800
        hover:scale-[1.02]
      "
    >
      <p className="text-sm text-slate-300">{text}</p>
    </button>
  );
}