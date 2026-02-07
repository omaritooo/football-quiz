import { describe, it, expect } from "vitest";
import {
  normalizeName,
  evaluateGuess,
  isCorrectGuess,
  createDottedName,
  getNameLetterCount,
  getKeyboardStates,
  createEmptyRow,
  createCurrentRow,
} from "@/utils/missing-xi";
import type { LetterGuess } from "@/types/missing-xi";

describe("normalizeName", () => {
  it("converts to uppercase", () => {
    expect(normalizeName("messi")).toBe("MESSI");
  });

  it("removes accents/diacritics", () => {
    expect(normalizeName("Müller")).toBe("MULLER");
    expect(normalizeName("Mbappé")).toBe("MBAPPE");
    expect(normalizeName("Higuaín")).toBe("HIGUAIN");
  });

  it("removes non-letter characters", () => {
    expect(normalizeName("De Bruyne")).toBe("DEBRUYNE");
    expect(normalizeName("van Dijk")).toBe("VANDIJK");
    expect(normalizeName("O'Neill")).toBe("ONEILL");
  });

  it("handles empty string", () => {
    expect(normalizeName("")).toBe("");
  });

  it("handles complex names", () => {
    expect(normalizeName("João Félix")).toBe("JOAOFELIX");
  });
});

describe("evaluateGuess", () => {
  it("marks all correct letters for exact match", () => {
    const result = evaluateGuess("MESSI", "Messi");

    expect(result).toHaveLength(5);
    expect(result.every((r) => r.state === "correct")).toBe(true);
  });

  it("marks letters not in answer as absent", () => {
    const result = evaluateGuess("XXXXX", "Messi");

    expect(result.every((r) => r.state === "absent")).toBe(true);
  });

  it("marks present letters correctly", () => {
    const result = evaluateGuess("ISMES", "Messi");

    // I is present (in position 4 in answer)
    expect(result[0]).toEqual({ letter: "I", state: "present" });
    // S is present
    expect(result[1]).toEqual({ letter: "S", state: "present" });
    // M is present (position 0 in answer)
    expect(result[2]).toEqual({ letter: "M", state: "present" });
    // E is present (position 1 in answer)
    expect(result[3]).toEqual({ letter: "E", state: "present" });
    // S is present
    expect(result[4]).toEqual({ letter: "S", state: "present" });
  });

  it("prioritizes correct over present for duplicate letters", () => {
    // Answer: MESSI has two S letters at positions 2 and 3
    const result = evaluateGuess("SSSSS", "Messi");

    // Positions 2 and 3 should be correct (exact match)
    expect(result[2].state).toBe("correct");
    expect(result[3].state).toBe("correct");
    // Other S letters should be absent (all S's in answer are used)
    expect(result[0].state).toBe("absent");
    expect(result[1].state).toBe("absent");
    expect(result[4].state).toBe("absent");
  });

  it("handles guess shorter than answer", () => {
    const result = evaluateGuess("MES", "Messi");

    expect(result).toHaveLength(3);
    expect(result[0]).toEqual({ letter: "M", state: "correct" });
    expect(result[1]).toEqual({ letter: "E", state: "correct" });
    expect(result[2]).toEqual({ letter: "S", state: "correct" });
  });

  it("handles guess longer than answer", () => {
    const result = evaluateGuess("MESSIX", "Messi");

    // First 5 should match
    expect(result.slice(0, 5).every((r) => r.state === "correct")).toBe(true);
    // 6th character should be absent
    expect(result[5]).toEqual({ letter: "X", state: "absent" });
  });

  it("normalizes answer with accents", () => {
    const result = evaluateGuess("MULLER", "Müller");

    expect(result.every((r) => r.state === "correct")).toBe(true);
  });
});

describe("isCorrectGuess", () => {
  it("returns true for exact match", () => {
    expect(isCorrectGuess("MESSI", "Messi")).toBe(true);
  });

  it("is case insensitive", () => {
    expect(isCorrectGuess("messi", "MESSI")).toBe(true);
  });

  it("normalizes accented answer", () => {
    expect(isCorrectGuess("MULLER", "Müller")).toBe(true);
  });

  it("returns false for wrong guess", () => {
    expect(isCorrectGuess("RONALDO", "Messi")).toBe(false);
  });

  it("handles spaces in answer", () => {
    expect(isCorrectGuess("VANDIJK", "van Dijk")).toBe(true);
  });
});

describe("createDottedName", () => {
  it("creates dots for each letter", () => {
    expect(createDottedName("Messi")).toBe(".....");
    expect(createDottedName("Ronaldo")).toBe(".......");
  });

  it("ignores spaces and special characters", () => {
    expect(createDottedName("De Bruyne")).toBe("........");
    expect(createDottedName("Müller")).toBe("......");
  });
});

describe("getNameLetterCount", () => {
  it("returns correct letter count", () => {
    expect(getNameLetterCount("Messi")).toBe(5);
    expect(getNameLetterCount("Ronaldo")).toBe(7);
  });

  it("excludes spaces and special characters", () => {
    expect(getNameLetterCount("De Bruyne")).toBe(8);
    expect(getNameLetterCount("van Dijk")).toBe(7);
  });

  it("counts normalized letters only", () => {
    expect(getNameLetterCount("Müller")).toBe(6);
    expect(getNameLetterCount("Mbappé")).toBe(6);
  });
});

describe("getKeyboardStates", () => {
  it("returns empty map for no guesses", () => {
    const result = getKeyboardStates([]);
    expect(result.size).toBe(0);
  });

  it("tracks letter states from guesses", () => {
    const guesses: LetterGuess[][] = [
      [
        { letter: "M", state: "correct" },
        { letter: "E", state: "correct" },
        { letter: "X", state: "absent" },
      ],
    ];

    const result = getKeyboardStates(guesses);

    expect(result.get("M")).toBe("correct");
    expect(result.get("E")).toBe("correct");
    expect(result.get("X")).toBe("absent");
  });

  it("prioritizes correct over other states", () => {
    const guesses: LetterGuess[][] = [
      [{ letter: "M", state: "absent" }],
      [{ letter: "M", state: "present" }],
      [{ letter: "M", state: "correct" }],
    ];

    const result = getKeyboardStates(guesses);
    expect(result.get("M")).toBe("correct");
  });

  it("prioritizes present over absent", () => {
    const guesses: LetterGuess[][] = [
      [{ letter: "M", state: "absent" }],
      [{ letter: "M", state: "present" }],
    ];

    const result = getKeyboardStates(guesses);
    expect(result.get("M")).toBe("present");
  });

  it("does not downgrade correct to present or absent", () => {
    const guesses: LetterGuess[][] = [
      [{ letter: "M", state: "correct" }],
      [{ letter: "M", state: "absent" }],
    ];

    const result = getKeyboardStates(guesses);
    expect(result.get("M")).toBe("correct");
  });
});

describe("createEmptyRow", () => {
  it("creates row of specified length", () => {
    const result = createEmptyRow(5);

    expect(result).toHaveLength(5);
  });

  it("all cells are empty with no letter", () => {
    const result = createEmptyRow(3);

    result.forEach((cell) => {
      expect(cell).toEqual({ letter: "", state: "empty" });
    });
  });
});

describe("createCurrentRow", () => {
  it("fills in typed letters as empty state", () => {
    const result = createCurrentRow("MES", 5);

    expect(result[0]).toEqual({ letter: "M", state: "empty" });
    expect(result[1]).toEqual({ letter: "E", state: "empty" });
    expect(result[2]).toEqual({ letter: "S", state: "empty" });
  });

  it("pads remaining cells with empty letters", () => {
    const result = createCurrentRow("MES", 5);

    expect(result[3]).toEqual({ letter: "", state: "empty" });
    expect(result[4]).toEqual({ letter: "", state: "empty" });
  });

  it("creates full empty row for empty input", () => {
    const result = createCurrentRow("", 5);

    result.forEach((cell) => {
      expect(cell).toEqual({ letter: "", state: "empty" });
    });
  });

  it("matches target length", () => {
    expect(createCurrentRow("ABC", 5)).toHaveLength(5);
    expect(createCurrentRow("ABCDEF", 6)).toHaveLength(6);
  });
});
