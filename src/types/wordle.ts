// Letter feedback states (Wordle-style)
export type LetterState = "correct" | "present" | "absent" | "empty";

// A single letter with its evaluated state
export interface LetterGuess {
  letter: string;
  state: LetterState;
}

// Game statistics
export interface WordleStats {
  gamesPlayed: number;
  gamesWon: number;
  currentStreak: number;
  maxStreak: number;
  guessDistribution: number[]; // [0]: solved in 1, [1]: solved in 2, etc.
}

// Overall Wordle game state
export interface WordleState {
  targetWord: string; // The normalized surname to guess
  targetDisplay: string; // Original surname for display
  playerName: string; // Full player name for reveal
  wordLength: number; // Length of the target word
  guesses: LetterGuess[][]; // Previous guess rows
  currentGuess: string; // Current input
  guessCount: number;
  maxGuesses: number; // 6 for standard Wordle
  isComplete: boolean;
  isCorrect: boolean;
  gameNumber: number; // Track which game we're on
}

// Keyboard key state tracking
export type KeyboardState = Map<string, LetterState>;
