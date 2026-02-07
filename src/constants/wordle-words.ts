import { players } from "./players";

function normalizeName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z]/g, "");
}

function getLastName(fullName: string): string {
  const parts = fullName.split(" ");
  return parts[parts.length - 1];
}

export interface PlayerWord {
  id: string;
  fullName: string;
  surname: string;
  normalized: string;
}
export const PLAYER_WORDS: PlayerWord[] = players.map((player) => {
  const surname = getLastName(player.name);
  return {
    id: player.id,
    fullName: player.name,
    surname,
    normalized: normalizeName(surname),
  };
});

export function getRandomPlayerWord(): PlayerWord {
  const index = Math.floor(Math.random() * PLAYER_WORDS.length);
  return PLAYER_WORDS[index];
}

export function isValidPlayerGuess(guess: string): boolean {
  const normalized = normalizeName(guess);
  return PLAYER_WORDS.some((p) => p.normalized === normalized);
}
