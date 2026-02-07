import { describe, it, expect } from "vitest";
import {
  PLAYER_WORDS,
  getRandomPlayerWord,
  isValidPlayerGuess,
} from "@/constants/wordle-words";

describe("PLAYER_WORDS", () => {
  it("is an array of player words", () => {
    expect(Array.isArray(PLAYER_WORDS)).toBe(true);
    expect(PLAYER_WORDS.length).toBeGreaterThan(0);
  });

  it("each player word has required properties", () => {
    PLAYER_WORDS.forEach((player) => {
      expect(player).toHaveProperty("id");
      expect(player).toHaveProperty("fullName");
      expect(player).toHaveProperty("surname");
      expect(player).toHaveProperty("normalized");

      expect(typeof player.id).toBe("string");
      expect(typeof player.fullName).toBe("string");
      expect(typeof player.surname).toBe("string");
      expect(typeof player.normalized).toBe("string");
    });
  });

  it("normalized names are uppercase", () => {
    PLAYER_WORDS.forEach((player) => {
      expect(player.normalized).toBe(player.normalized.toUpperCase());
    });
  });

  it("normalized names contain only letters", () => {
    const letterOnlyPattern = /^[A-Z]+$/;

    PLAYER_WORDS.forEach((player) => {
      expect(player.normalized).toMatch(letterOnlyPattern);
    });
  });

  it("surname is extracted from full name", () => {
    // Just check that surname is part of or derived from fullName
    PLAYER_WORDS.forEach((player) => {
      // The surname should be the last part of the name
      const nameParts = player.fullName.split(" ");
      const lastName = nameParts[nameParts.length - 1];
      expect(player.surname).toBe(lastName);
    });
  });
});

describe("getRandomPlayerWord", () => {
  it("returns a valid player word", () => {
    const player = getRandomPlayerWord();

    expect(player).toHaveProperty("id");
    expect(player).toHaveProperty("fullName");
    expect(player).toHaveProperty("surname");
    expect(player).toHaveProperty("normalized");
  });

  it("returns player from PLAYER_WORDS", () => {
    const player = getRandomPlayerWord();

    const found = PLAYER_WORDS.find((p) => p.id === player.id);
    expect(found).toBeDefined();
  });

  it("returns different players over multiple calls", () => {
    const players = new Set<string>();

    // Get 50 random players and track unique IDs
    for (let i = 0; i < 50; i++) {
      const player = getRandomPlayerWord();
      players.add(player.id);
    }

    // Should have gotten at least a few different players
    // (unless PLAYER_WORDS only has 1 player)
    if (PLAYER_WORDS.length > 1) {
      expect(players.size).toBeGreaterThan(1);
    }
  });
});

describe("isValidPlayerGuess", () => {
  it("returns true for valid player surname", () => {
    // Get a known player from the list
    const player = PLAYER_WORDS[0];

    expect(isValidPlayerGuess(player.normalized)).toBe(true);
    expect(isValidPlayerGuess(player.surname)).toBe(true);
  });

  it("is case insensitive", () => {
    const player = PLAYER_WORDS[0];

    expect(isValidPlayerGuess(player.normalized.toLowerCase())).toBe(true);
    expect(isValidPlayerGuess(player.normalized.toUpperCase())).toBe(true);
  });

  it("returns false for invalid guess", () => {
    expect(isValidPlayerGuess("XYZABC")).toBe(false);
    expect(isValidPlayerGuess("NOTAPLAYER")).toBe(false);
  });

  it("normalizes accented input", () => {
    // If there's a player with accented name, test that
    const playerWithAccent = PLAYER_WORDS.find((p) =>
      p.fullName.match(/[àáâãäåèéêëìíîïòóôõöùúûüñç]/i),
    );

    if (playerWithAccent) {
      expect(isValidPlayerGuess(playerWithAccent.surname)).toBe(true);
    }
  });

  it("handles empty string", () => {
    expect(isValidPlayerGuess("")).toBe(false);
  });
});
