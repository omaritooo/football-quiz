import { describe, it, expect } from "vitest";
import {
  evaluateGuess,
  isCorrectGuess,
  getKeyboardStates,
  createEmptyRow,
  createCurrentRow,
  MAX_GUESSES,
  KEYBOARD_ROWS,
} from "@/utils/wordle";
import type { LetterGuess } from "@/types/wordle";

describe("evaluateGuess", () => {
  it("marks all correct letters for exact match", () => {
    const result = evaluateGuess("MESSI", "MESSI");

    expect(result).toHaveLength(5);
    expect(result.every((r) => r.state === "correct")).toBe(true);
  });

  it("is case insensitive", () => {
    const result = evaluateGuess("messi", "MESSI");

    expect(result.every((r) => r.state === "correct")).toBe(true);
  });

  it("marks letters not in answer as absent", () => {
    const result = evaluateGuess("XXXXX", "MESSI");

    expect(result.every((r) => r.state === "absent")).toBe(true);
  });

  it("marks present letters correctly", () => {
    const result = evaluateGuess("ISMES", "MESSI");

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

  it("handles duplicate letters correctly - prioritizes correct", () => {
    // Answer: MESSI has two S letters at positions 2 and 3
    const result = evaluateGuess("SSSSS", "MESSI");

    // Positions 2 and 3 should be correct (exact match)
    expect(result[2].state).toBe("correct");
    expect(result[3].state).toBe("correct");
    // Other S letters should be absent (all S's in answer are used)
    expect(result[0].state).toBe("absent");
    expect(result[1].state).toBe("absent");
    expect(result[4].state).toBe("absent");
  });

  it("handles case where same letter appears as correct and present", () => {
    // Answer: HELLO
    // Guess:  LLLLO
    const result = evaluateGuess("LLLLO", "HELLO");

    // Position 2 and 3 have L in answer
    expect(result[2].state).toBe("correct"); // L at position 2 matches
    expect(result[3].state).toBe("correct"); // L at position 3 matches
    expect(result[0].state).toBe("absent"); // Extra L's
    expect(result[1].state).toBe("absent");
    expect(result[4].state).toBe("correct"); // O matches
  });

  it("handles different word lengths", () => {
    const result = evaluateGuess("RONALDO", "RONALDO");

    expect(result).toHaveLength(7);
    expect(result.every((r) => r.state === "correct")).toBe(true);
  });

  it("handles short words", () => {
    const result = evaluateGuess("KANE", "KANE");

    expect(result).toHaveLength(4);
    expect(result.every((r) => r.state === "correct")).toBe(true);
  });
});

describe("isCorrectGuess", () => {
  it("returns true for exact match", () => {
    expect(isCorrectGuess("MESSI", "MESSI")).toBe(true);
  });

  it("is case insensitive", () => {
    expect(isCorrectGuess("messi", "MESSI")).toBe(true);
    expect(isCorrectGuess("Messi", "messi")).toBe(true);
  });

  it("returns false for wrong guess", () => {
    expect(isCorrectGuess("RONALDO", "MESSI")).toBe(false);
  });

  it("returns false for partial match", () => {
    expect(isCorrectGuess("MESS", "MESSI")).toBe(false);
    expect(isCorrectGuess("MESSIX", "MESSI")).toBe(false);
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
      [{ letter: "M", state: "present" }],
      [{ letter: "M", state: "absent" }],
    ];

    const result = getKeyboardStates(guesses);
    expect(result.get("M")).toBe("correct");
  });

  it("handles multiple letters across guesses", () => {
    const guesses: LetterGuess[][] = [
      [
        { letter: "A", state: "absent" },
        { letter: "B", state: "present" },
        { letter: "C", state: "correct" },
      ],
      [
        { letter: "D", state: "absent" },
        { letter: "E", state: "correct" },
        { letter: "A", state: "present" }, // A upgrades from absent to present
      ],
    ];

    const result = getKeyboardStates(guesses);

    expect(result.get("A")).toBe("present");
    expect(result.get("B")).toBe("present");
    expect(result.get("C")).toBe("correct");
    expect(result.get("D")).toBe("absent");
    expect(result.get("E")).toBe("correct");
  });
});

describe("createEmptyRow", () => {
  it("creates row of specified length", () => {
    expect(createEmptyRow(5)).toHaveLength(5);
    expect(createEmptyRow(7)).toHaveLength(7);
    expect(createEmptyRow(4)).toHaveLength(4);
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
    expect(createCurrentRow("ABCD", 10)).toHaveLength(10);
  });

  it("handles full word", () => {
    const result = createCurrentRow("MESSI", 5);

    expect(result.every((cell) => cell.letter !== "")).toBe(true);
    expect(result.every((cell) => cell.state === "empty")).toBe(true);
  });
});

describe("Constants", () => {
  it("MAX_GUESSES is 6", () => {
    expect(MAX_GUESSES).toBe(6);
  });

  it("KEYBOARD_ROWS has 3 rows", () => {
    expect(KEYBOARD_ROWS).toHaveLength(3);
  });

  it("keyboard has all letters", () => {
    const allKeys = KEYBOARD_ROWS.flat();
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    letters.forEach((letter) => {
      expect(allKeys).toContain(letter);
    });
  });

  it("keyboard has ENTER and backspace", () => {
    const allKeys = KEYBOARD_ROWS.flat();

    expect(allKeys).toContain("ENTER");
    expect(allKeys).toContain("⌫");
  });
});
