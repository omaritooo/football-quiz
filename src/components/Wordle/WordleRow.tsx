import type { LetterGuess } from "@/types/wordle";
import { WordleCell } from "./WordleCell";

interface WordleRowProps {
  cells: LetterGuess[];
  isRevealing?: boolean;
  isCurrentRow?: boolean;
  isInvalidShake?: boolean;
}

export const WordleRow = ({
  cells,
  isRevealing = false,
  isCurrentRow = false,
  isInvalidShake = false,
}: WordleRowProps) => {
  return (
    <div className="flex gap-1.5">
      {cells.map((cell, index) => (
        <WordleCell
          key={index}
          letter={cell.letter}
          state={cell.state}
          isRevealing={isRevealing}
          revealDelay={index * 0.3}
          isCurrentRow={isCurrentRow}
          isInvalidShake={isInvalidShake}
        />
      ))}
    </div>
  );
};
