import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useWordle } from "@/hooks/useWordle";
import { MAX_GUESSES } from "@/utils/wordle";
import type { PlayerWord } from "@/constants/wordle-words";

const mockPlayer: PlayerWord = {
  id: "messi",
  fullName: "Lionel Messi",
  surname: "Messi",
  normalized: "MESSI",
};

const mockPlayer2: PlayerWord = {
  id: "ronaldo",
  fullName: "Cristiano Ronaldo",
  surname: "Ronaldo",
  normalized: "RONALDO",
};

vi.mock("@/constants/wordle-words", () => {
  let callCount = 0;
  return {
    getRandomPlayerWord: vi.fn(() => {
      callCount++;
      return callCount % 2 === 1 ? mockPlayer : mockPlayer2;
    }),
  };
});

describe("useWordle", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("initialization", () => {
    it("initializes with correct default state", () => {
      const { result } = renderHook(() => useWordle());

      expect(result.current.state.guesses).toEqual([]);
      expect(result.current.state.currentGuess).toBe("");
      expect(result.current.state.guessCount).toBe(0);
      expect(result.current.state.maxGuesses).toBe(MAX_GUESSES);
      expect(result.current.state.isComplete).toBe(false);
      expect(result.current.state.isCorrect).toBe(false);
      expect(result.current.state.gameNumber).toBe(1);
    });

    it("sets up player word from random selection", () => {
      const { result } = renderHook(() => useWordle());

      expect(result.current.state.targetWord).toBeDefined();
      expect(result.current.state.targetDisplay).toBeDefined();
      expect(result.current.state.playerName).toBeDefined();
      expect(result.current.state.wordLength).toBeGreaterThan(0);
    });

    it("initializes keyboard states as empty", () => {
      const { result } = renderHook(() => useWordle());

      expect(result.current.keyboardStates.size).toBe(0);
    });

    it("initializes shake as false", () => {
      const { result } = renderHook(() => useWordle());

      expect(result.current.shake).toBe(false);
    });
  });

  describe("addLetter", () => {
    it("adds letter to current guess", () => {
      const { result } = renderHook(() => useWordle());

      act(() => {
        result.current.addLetter("M");
      });

      expect(result.current.state.currentGuess).toBe("M");
    });

    it("adds multiple letters", () => {
      const { result } = renderHook(() => useWordle());

      act(() => {
        result.current.addLetter("M");
        result.current.addLetter("E");
        result.current.addLetter("S");
      });

      expect(result.current.state.currentGuess).toBe("MES");
    });

    it("converts to uppercase", () => {
      const { result } = renderHook(() => useWordle());

      act(() => {
        result.current.addLetter("m");
      });

      expect(result.current.state.currentGuess).toBe("M");
    });

    it("does not exceed word length", () => {
      const { result } = renderHook(() => useWordle());
      const wordLength = result.current.state.wordLength;

      // Try to add more letters than word length
      act(() => {
        for (let i = 0; i < wordLength + 3; i++) {
          result.current.addLetter("A");
        }
      });

      expect(result.current.state.currentGuess.length).toBe(wordLength);
    });

    it("does not add letters when game is complete", () => {
      const { result } = renderHook(() => useWordle());
      const targetWord = result.current.state.targetWord;

      // Complete the game with correct guess
      act(() => {
        for (const letter of targetWord) {
          result.current.addLetter(letter);
        }
      });

      act(() => {
        result.current.submitGuess();
      });

      // Try to add more letters
      act(() => {
        result.current.addLetter("X");
      });

      expect(result.current.state.currentGuess).toBe("");
    });
  });

  describe("removeLetter", () => {
    it("removes last letter from current guess", () => {
      const { result } = renderHook(() => useWordle());

      act(() => {
        result.current.addLetter("M");
        result.current.addLetter("E");
        result.current.addLetter("S");
      });

      expect(result.current.state.currentGuess).toBe("MES");

      act(() => {
        result.current.removeLetter();
      });

      expect(result.current.state.currentGuess).toBe("ME");
    });

    it("does nothing on empty guess", () => {
      const { result } = renderHook(() => useWordle());

      act(() => {
        result.current.removeLetter();
      });

      expect(result.current.state.currentGuess).toBe("");
    });

    it("does not work when game is complete", () => {
      const { result } = renderHook(() => useWordle());
      const targetWord = result.current.state.targetWord;

      // Complete the game
      act(() => {
        for (const letter of targetWord) {
          result.current.addLetter(letter);
        }
      });

      act(() => {
        result.current.submitGuess();
      });

      // Add a letter to new current guess (won't work because game is complete)
      // This test confirms removeLetter also doesn't work
      act(() => {
        result.current.addLetter("X");
        result.current.removeLetter();
      });

      expect(result.current.state.currentGuess).toBe("");
    });
  });

  describe("submitGuess", () => {
    it("does not submit incomplete guess", () => {
      const { result } = renderHook(() => useWordle());

      act(() => {
        result.current.addLetter("M");
        result.current.addLetter("E");
      });

      let submitResult: { isCorrect: boolean; isComplete: boolean };
      act(() => {
        submitResult = result.current.submitGuess();
      });

      expect(submitResult!.isCorrect).toBe(false);
      expect(submitResult!.isComplete).toBe(false);
      expect(result.current.state.guesses).toHaveLength(0);
    });

    it("submits correct guess and wins", () => {
      const { result } = renderHook(() => useWordle());
      const targetWord = result.current.state.targetWord;

      act(() => {
        for (const letter of targetWord) {
          result.current.addLetter(letter);
        }
      });

      let submitResult: { isCorrect: boolean; isComplete: boolean };
      act(() => {
        submitResult = result.current.submitGuess();
      });

      expect(submitResult!.isCorrect).toBe(true);
      expect(submitResult!.isComplete).toBe(true);
      expect(result.current.state.isCorrect).toBe(true);
      expect(result.current.state.isComplete).toBe(true);
    });

    it("submits wrong guess and continues", () => {
      const { result } = renderHook(() => useWordle());
      const wordLength = result.current.state.wordLength;

      act(() => {
        for (let i = 0; i < wordLength; i++) {
          result.current.addLetter("X");
        }
      });

      let submitResult: { isCorrect: boolean; isComplete: boolean };
      act(() => {
        submitResult = result.current.submitGuess();
      });

      expect(submitResult!.isCorrect).toBe(false);
      expect(submitResult!.isComplete).toBe(false);
      expect(result.current.state.isComplete).toBe(false);
      expect(result.current.state.guesses).toHaveLength(1);
    });

    it("adds guess to guesses array", () => {
      const { result } = renderHook(() => useWordle());
      const wordLength = result.current.state.wordLength;

      act(() => {
        for (let i = 0; i < wordLength; i++) {
          result.current.addLetter("X");
        }
      });

      act(() => {
        result.current.submitGuess();
      });

      expect(result.current.state.guesses).toHaveLength(1);
      expect(result.current.state.guesses[0]).toHaveLength(wordLength);
    });

    it("clears current guess after submit", () => {
      const { result } = renderHook(() => useWordle());
      const wordLength = result.current.state.wordLength;

      act(() => {
        for (let i = 0; i < wordLength; i++) {
          result.current.addLetter("X");
        }
      });

      act(() => {
        result.current.submitGuess();
      });

      expect(result.current.state.currentGuess).toBe("");
    });

    it("increments guess count", () => {
      const { result } = renderHook(() => useWordle());
      const wordLength = result.current.state.wordLength;

      expect(result.current.state.guessCount).toBe(0);

      act(() => {
        for (let i = 0; i < wordLength; i++) {
          result.current.addLetter("X");
        }
      });

      act(() => {
        result.current.submitGuess();
      });

      expect(result.current.state.guessCount).toBe(1);
    });

    it("ends game after max guesses", () => {
      const { result } = renderHook(() => useWordle());
      const wordLength = result.current.state.wordLength;

      // Use up all guesses with wrong answers
      for (let i = 0; i < MAX_GUESSES; i++) {
        act(() => {
          for (let j = 0; j < wordLength; j++) {
            result.current.addLetter("X");
          }
        });

        act(() => {
          result.current.submitGuess();
        });
      }

      expect(result.current.state.isComplete).toBe(true);
      expect(result.current.state.isCorrect).toBe(false);
      expect(result.current.state.guessCount).toBe(MAX_GUESSES);
    });

    it("updates keyboard states", () => {
      const { result } = renderHook(() => useWordle());
      const wordLength = result.current.state.wordLength;

      act(() => {
        for (let i = 0; i < wordLength; i++) {
          result.current.addLetter("X");
        }
      });

      act(() => {
        result.current.submitGuess();
      });

      // X should now have a state (likely absent)
      expect(result.current.keyboardStates.get("X")).toBeDefined();
    });
  });

  describe("newGame", () => {
    it("resets game state", () => {
      const { result } = renderHook(() => useWordle());
      const wordLength = result.current.state.wordLength;

      // Make some guesses
      act(() => {
        for (let i = 0; i < wordLength; i++) {
          result.current.addLetter("X");
        }
      });

      act(() => {
        result.current.submitGuess();
      });

      act(() => {
        result.current.newGame();
      });

      expect(result.current.state.guesses).toEqual([]);
      expect(result.current.state.currentGuess).toBe("");
      expect(result.current.state.guessCount).toBe(0);
      expect(result.current.state.isComplete).toBe(false);
      expect(result.current.state.isCorrect).toBe(false);
    });

    it("increments game number", () => {
      const { result } = renderHook(() => useWordle());

      expect(result.current.state.gameNumber).toBe(1);

      act(() => {
        result.current.newGame();
      });

      expect(result.current.state.gameNumber).toBe(2);
    });

    it("gets new random player word", () => {
      const { result } = renderHook(() => useWordle());
      const firstWord = result.current.state.targetWord;

      act(() => {
        result.current.newGame();
      });

      // The mock alternates between two players
      expect(result.current.state.targetWord).not.toBe(firstWord);
    });

    it("resets keyboard states", () => {
      const { result } = renderHook(() => useWordle());
      const wordLength = result.current.state.wordLength;

      // Make a guess to populate keyboard states
      act(() => {
        for (let i = 0; i < wordLength; i++) {
          result.current.addLetter("X");
        }
      });

      act(() => {
        result.current.submitGuess();
      });

      expect(result.current.keyboardStates.size).toBeGreaterThan(0);

      act(() => {
        result.current.newGame();
      });

      expect(result.current.keyboardStates.size).toBe(0);
    });
  });

  describe("setShake", () => {
    it("updates shake state", () => {
      const { result } = renderHook(() => useWordle());

      expect(result.current.shake).toBe(false);

      act(() => {
        result.current.setShake(true);
      });

      expect(result.current.shake).toBe(true);

      act(() => {
        result.current.setShake(false);
      });

      expect(result.current.shake).toBe(false);
    });
  });
});
