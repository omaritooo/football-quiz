import type { Player, FeedbackItem, FeedbackState } from "@/types/who-are-ya";

export function getClubIds(player: Player): Set<string> {
  return new Set(player.clubs.map((c) => c.clubId.toLowerCase()));
}
export function compareNationality(
  guess: Player,
  answer: Player,
): FeedbackItem {
  const isMatch =
    guess.nationality.toLowerCase() === answer.nationality.toLowerCase();
  return {
    label: "Nationality",
    state: isMatch ? "correct" : "wrong",
    value: guess.nationality,
  };
}
export function compareLeague(guess: Player, answer: Player): FeedbackItem {
  const isMatch =
    guess.clubs[0].league.toLowerCase() ===
    answer.clubs[0].league.toLowerCase();
  return {
    label: "League",
    state: isMatch ? "correct" : "wrong",
    value: guess.clubs[0].league,
  };
}

export function comparePosition(guess: Player, answer: Player): FeedbackItem {
  const isMatch =
    guess.position.toLowerCase() === answer.position.toLowerCase();
  return {
    label: "Position",
    state: isMatch ? "correct" : "wrong",
    value: guess.position,
  };
}

export function compareAge(guess: Player, answer: Player): FeedbackItem {
  let state: FeedbackState;

  if (guess.age === answer.age) {
    state = "correct";
  } else if (guess.age < answer.age) {
    state = "higher";
  } else {
    state = "lower";
  }

  return {
    label: "Age",
    state,
    value: guess.age,
  };
}

export function compareClubs(guess: Player, answer: Player): FeedbackItem {
  const guessClubs = getClubIds(guess);
  const answerClubs = getClubIds(answer);

  const sharedClubs = [...guessClubs].filter((club) => answerClubs.has(club));

  const allMatch =
    guessClubs.size === answerClubs.size &&
    sharedClubs.length === guessClubs.size;

  let state: FeedbackState;
  if (allMatch) {
    state = "correct";
  } else if (sharedClubs.length > 0) {
    state = "partial";
  } else {
    state = "wrong";
  }

  const clubNames = guess.clubs.map((c) => c.clubId).join(", ");

  return {
    label: "Clubs",
    state,
    value: clubNames,
  };
}

export function evaluatePlayerGuess(
  guess: Player,
  answer: Player,
): FeedbackItem[] {
  return [
    compareNationality(guess, answer),
    comparePosition(guess, answer),
    compareAge(guess, answer),
    compareLeague(guess, answer),
    compareClubs(guess, answer),
  ];
}

export function isCorrectPlayerGuess(guess: Player, answer: Player): boolean {
  return guess.id.toLowerCase() === answer.id.toLowerCase();
}

export function getSharedClubs(guess: Player, answer: Player): string[] {
  const guessClubs = getClubIds(guess);
  const answerClubs = getClubIds(answer);
  return [...guessClubs].filter((club) => answerClubs.has(club));
}
