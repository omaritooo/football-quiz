import { describe, it, expect } from "vitest";
import type { Player } from "@/types/who-are-ya";
import {
  getClubIds,
  compareNationality,
  compareLeague,
  comparePosition,
  compareAge,
  compareClubs,
  evaluatePlayerGuess,
  isCorrectPlayerGuess,
  getSharedClubs,
} from "@/utils/who-are-ya";

const createPlayer = (overrides: Partial<Player> = {}): Player => ({
  id: "test-player",
  name: "Test Player",
  nationality: "GB",
  position: "FW",
  age: 25,
  image: "/test.png",
  clubs: [
    { clubId: "arsenal", league: "Premier League", from: 2020, to: 2024 },
  ],
  ...overrides,
});

describe("getClubIds", () => {
  it("returns a set of lowercase club IDs", () => {
    const player = createPlayer({
      clubs: [
        { clubId: "Arsenal", league: "Premier League", from: 2020, to: 2024 },
        { clubId: "Chelsea", league: "Premier League", from: 2018, to: 2020 },
      ],
    });

    const result = getClubIds(player);

    expect(result).toEqual(new Set(["arsenal", "chelsea"]));
  });

  it("returns empty set for player with no clubs", () => {
    const player = createPlayer({ clubs: [] });

    const result = getClubIds(player);

    expect(result).toEqual(new Set());
  });
});

describe("compareNationality", () => {
  it("returns correct state when nationalities match", () => {
    const guess = createPlayer({ nationality: "AR" });
    const answer = createPlayer({ nationality: "AR" });

    const result = compareNationality(guess, answer);

    expect(result).toEqual({
      label: "Nationality",
      state: "correct",
      value: "AR",
    });
  });

  it("returns wrong state when nationalities differ", () => {
    const guess = createPlayer({ nationality: "AR" });
    const answer = createPlayer({ nationality: "BR" });

    const result = compareNationality(guess, answer);

    expect(result).toEqual({
      label: "Nationality",
      state: "wrong",
      value: "AR",
    });
  });

  it("is case insensitive", () => {
    const guess = createPlayer({ nationality: "ar" });
    const answer = createPlayer({ nationality: "AR" });

    const result = compareNationality(guess, answer);

    expect(result.state).toBe("correct");
  });
});

describe("compareLeague", () => {
  it("returns correct state when leagues match", () => {
    const guess = createPlayer({
      clubs: [
        { clubId: "arsenal", league: "Premier League", from: 2020, to: 2024 },
      ],
    });
    const answer = createPlayer({
      clubs: [
        { clubId: "chelsea", league: "Premier League", from: 2020, to: 2024 },
      ],
    });

    const result = compareLeague(guess, answer);

    expect(result).toEqual({
      label: "League",
      state: "correct",
      value: "Premier League",
    });
  });

  it("returns wrong state when leagues differ", () => {
    const guess = createPlayer({
      clubs: [{ clubId: "barcelona", league: "La Liga", from: 2020, to: 2024 }],
    });
    const answer = createPlayer({
      clubs: [
        { clubId: "arsenal", league: "Premier League", from: 2020, to: 2024 },
      ],
    });

    const result = compareLeague(guess, answer);

    expect(result).toEqual({
      label: "League",
      state: "wrong",
      value: "La Liga",
    });
  });

  it("is case insensitive", () => {
    const guess = createPlayer({
      clubs: [
        { clubId: "arsenal", league: "premier league", from: 2020, to: 2024 },
      ],
    });
    const answer = createPlayer({
      clubs: [
        { clubId: "chelsea", league: "Premier League", from: 2020, to: 2024 },
      ],
    });

    const result = compareLeague(guess, answer);

    expect(result.state).toBe("correct");
  });
});

describe("comparePosition", () => {
  it("returns correct state when positions match", () => {
    const guess = createPlayer({ position: "FW" });
    const answer = createPlayer({ position: "FW" });

    const result = comparePosition(guess, answer);

    expect(result).toEqual({
      label: "Position",
      state: "correct",
      value: "FW",
    });
  });

  it("returns wrong state when positions differ", () => {
    const guess = createPlayer({ position: "GK" });
    const answer = createPlayer({ position: "FW" });

    const result = comparePosition(guess, answer);

    expect(result).toEqual({
      label: "Position",
      state: "wrong",
      value: "GK",
    });
  });

  it("is case insensitive", () => {
    const guess = createPlayer({ position: "fw" });
    const answer = createPlayer({ position: "FW" });

    const result = comparePosition(guess, answer);

    expect(result.state).toBe("correct");
  });
});

describe("compareAge", () => {
  it("returns correct state when ages match", () => {
    const guess = createPlayer({ age: 30 });
    const answer = createPlayer({ age: 30 });

    const result = compareAge(guess, answer);

    expect(result).toEqual({
      label: "Age",
      state: "correct",
      value: 30,
    });
  });

  it("returns higher state when guess age is lower than answer", () => {
    const guess = createPlayer({ age: 25 });
    const answer = createPlayer({ age: 30 });

    const result = compareAge(guess, answer);

    expect(result).toEqual({
      label: "Age",
      state: "higher",
      value: 25,
    });
  });

  it("returns lower state when guess age is higher than answer", () => {
    const guess = createPlayer({ age: 35 });
    const answer = createPlayer({ age: 30 });

    const result = compareAge(guess, answer);

    expect(result).toEqual({
      label: "Age",
      state: "lower",
      value: 35,
    });
  });
});

describe("compareClubs", () => {
  it("returns correct state when all clubs match exactly", () => {
    const clubs = [
      { clubId: "arsenal", league: "Premier League", from: 2020, to: 2024 },
      { clubId: "chelsea", league: "Premier League", from: 2018, to: 2020 },
    ];
    const guess = createPlayer({ clubs });
    const answer = createPlayer({ clubs });

    const result = compareClubs(guess, answer);

    expect(result.state).toBe("correct");
    expect(result.label).toBe("Clubs");
  });

  it("returns partial state when some clubs match", () => {
    const guess = createPlayer({
      clubs: [
        { clubId: "arsenal", league: "Premier League", from: 2020, to: 2024 },
        { clubId: "chelsea", league: "Premier League", from: 2018, to: 2020 },
      ],
    });
    const answer = createPlayer({
      clubs: [
        { clubId: "arsenal", league: "Premier League", from: 2020, to: 2024 },
        { clubId: "liverpool", league: "Premier League", from: 2015, to: 2020 },
      ],
    });

    const result = compareClubs(guess, answer);

    expect(result.state).toBe("partial");
  });

  it("returns wrong state when no clubs match", () => {
    const guess = createPlayer({
      clubs: [{ clubId: "barcelona", league: "La Liga", from: 2020, to: 2024 }],
    });
    const answer = createPlayer({
      clubs: [
        { clubId: "arsenal", league: "Premier League", from: 2020, to: 2024 },
      ],
    });

    const result = compareClubs(guess, answer);

    expect(result.state).toBe("wrong");
  });

  it("returns club names as comma-separated value", () => {
    const guess = createPlayer({
      clubs: [
        { clubId: "arsenal", league: "Premier League", from: 2020, to: 2024 },
        { clubId: "chelsea", league: "Premier League", from: 2018, to: 2020 },
      ],
    });
    const answer = createPlayer();

    const result = compareClubs(guess, answer);

    expect(result.value).toBe("arsenal, chelsea");
  });
});

describe("evaluatePlayerGuess", () => {
  it("returns feedback for all categories", () => {
    const guess = createPlayer();
    const answer = createPlayer();

    const result = evaluatePlayerGuess(guess, answer);

    expect(result).toHaveLength(5);
    expect(result.map((r) => r.label)).toEqual([
      "Nationality",
      "Position",
      "Age",
      "League",
      "Clubs",
    ]);
  });

  it("returns all correct when guess matches answer", () => {
    const player = createPlayer();

    const result = evaluatePlayerGuess(player, player);

    expect(result.every((r) => r.state === "correct")).toBe(true);
  });

  it("returns mixed feedback for partial matches", () => {
    const guess = createPlayer({
      nationality: "AR",
      position: "MF",
      age: 30,
    });
    const answer = createPlayer({
      nationality: "AR",
      position: "FW",
      age: 25,
    });

    const result = evaluatePlayerGuess(guess, answer);

    const nationalityFeedback = result.find((r) => r.label === "Nationality");
    const positionFeedback = result.find((r) => r.label === "Position");
    const ageFeedback = result.find((r) => r.label === "Age");

    expect(nationalityFeedback?.state).toBe("correct");
    expect(positionFeedback?.state).toBe("wrong");
    expect(ageFeedback?.state).toBe("lower");
  });
});

describe("isCorrectPlayerGuess", () => {
  it("returns true when player IDs match", () => {
    const guess = createPlayer({ id: "messi" });
    const answer = createPlayer({ id: "messi" });

    expect(isCorrectPlayerGuess(guess, answer)).toBe(true);
  });

  it("returns false when player IDs differ", () => {
    const guess = createPlayer({ id: "messi" });
    const answer = createPlayer({ id: "ronaldo" });

    expect(isCorrectPlayerGuess(guess, answer)).toBe(false);
  });

  it("is case insensitive", () => {
    const guess = createPlayer({ id: "Messi" });
    const answer = createPlayer({ id: "messi" });

    expect(isCorrectPlayerGuess(guess, answer)).toBe(true);
  });
});

describe("getSharedClubs", () => {
  it("returns shared clubs between two players", () => {
    const guess = createPlayer({
      clubs: [
        { clubId: "arsenal", league: "Premier League", from: 2020, to: 2024 },
        { clubId: "chelsea", league: "Premier League", from: 2018, to: 2020 },
      ],
    });
    const answer = createPlayer({
      clubs: [
        { clubId: "arsenal", league: "Premier League", from: 2015, to: 2020 },
        { clubId: "liverpool", league: "Premier League", from: 2010, to: 2015 },
      ],
    });

    const result = getSharedClubs(guess, answer);

    expect(result).toEqual(["arsenal"]);
  });

  it("returns empty array when no clubs are shared", () => {
    const guess = createPlayer({
      clubs: [{ clubId: "barcelona", league: "La Liga", from: 2020, to: 2024 }],
    });
    const answer = createPlayer({
      clubs: [
        { clubId: "arsenal", league: "Premier League", from: 2020, to: 2024 },
      ],
    });

    const result = getSharedClubs(guess, answer);

    expect(result).toEqual([]);
  });

  it("returns all clubs when both players have identical club history", () => {
    const clubs = [
      { clubId: "arsenal", league: "Premier League", from: 2020, to: 2024 },
      { clubId: "chelsea", league: "Premier League", from: 2018, to: 2020 },
    ];
    const guess = createPlayer({ clubs });
    const answer = createPlayer({ clubs });

    const result = getSharedClubs(guess, answer);

    expect(result).toHaveLength(2);
    expect(result).toContain("arsenal");
    expect(result).toContain("chelsea");
  });
});
