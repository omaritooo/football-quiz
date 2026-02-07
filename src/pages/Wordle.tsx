import { WordleBoard } from "@/components/Wordle";

export const Wordle = () => {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-background text-foreground py-8">
      <WordleBoard />
    </div>
  );
};
