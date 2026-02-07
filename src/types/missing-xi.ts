// Formation types supported by the game
export type Formation =
  | "4-3-3"
  | "4-4-2"
  | "3-5-2"
  | "4-2-3-1"
  | "5-3-2"
  | "3-4-3";

// Position on the pitch (row-based, 0 = GK, higher = forward)
export interface PitchPosition {
  row: number; // 0-4 (GK to forwards)
  col: number; // Position in row (0-indexed, left to right)
  totalInRow: number; // Total players in this row (for spacing calculation)
}

// A player in the match lineup
export interface MatchPlayer {
  id: string;
  name: string; // Full name to guess (surname only for guessing)
  jerseyNumber: number; // Display number (1-99)
  position: PitchPosition; // Where to render on tactic board
  positionLabel: string; // e.g., "GK", "CB", "LW", "ST"
}

// Match data structure
export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  date: string; // ISO date string
  competition: string; // e.g., "UEFA Champions League Final"
  season: string; // e.g., "2022/23"
  formation: Formation;
  players: MatchPlayer[]; // 11 players with positions
  teamDisplayed: "home" | "away"; // Which team's XI is shown
}

// Letter feedback states (Wordle-style)
export type LetterState = "correct" | "present" | "absent" | "empty";

// A single letter guess with its state
export interface LetterGuess {
  letter: string;
  state: LetterState;
}

// State for guessing a single player
export interface PlayerGuessState {
  playerId: string;
  targetName: string; // Normalized answer (surname only)
  guesses: LetterGuess[][]; // Array of guess rows
  currentGuess: string; // Current input
  isComplete: boolean;
  isCorrect: boolean;
  guessCount: number;
  maxGuesses: number; // 5 per player
}

// Overall game state
export interface MissingXIState {
  match: Match;
  matchIndex: number; // Current match index for navigation
  playerStates: Map<string, PlayerGuessState>;
  activePlayerId: string | null; // Currently selected player
  completedCount: number;
  correctCount: number;
  isGameComplete: boolean;
  isGivenUp: boolean;
}
