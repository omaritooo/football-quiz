export interface ClubHistory {
  clubId: string;
  league: string;
  from: number;
  to: number;
}

export interface Player {
  id: string;
  name: string;
  nationality: string;
  position: string;
  age: number;
  image: string;
  clubs: ClubHistory[];
}

export type FeedbackState =
  | "correct"
  | "partial"
  | "wrong"
  | "higher"
  | "lower";

export interface FeedbackItem {
  label: string;
  state: FeedbackState;
  value: string | number;
}

export interface GameState {
  answer: Player;
  guesses: Player[];
  maxGuesses: number;
  isComplete: boolean;
  isWon: boolean;
}
