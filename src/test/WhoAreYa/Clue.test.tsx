import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Clue } from "@/components/WhoAreYa/Clue";
import type { FeedbackItem } from "@/types/who-are-ya";

vi.mock("@/constants/logos", () => ({
  getClubLogo: (clubId: string) => `/mock-logos/${clubId}.png`,
}));

vi.mock("@/constants/leagues", () => ({
  getLeagueLogo: (league: string) => `/mock-leagues/${league}.svg`,
}));

vi.mock("motion/react", () => ({
  motion: {
    div: ({
      children,
      className,
      style,
    }: {
      children: React.ReactNode;
      className?: string;
      style?: React.CSSProperties;
    }) => (
      <div className={className} style={style} data-testid="clue-container">
        {children}
      </div>
    ),
  },
}));

describe("Clue", () => {
  describe("state styling", () => {
    it("applies green background for correct state", () => {
      const props: FeedbackItem = {
        label: "Position",
        state: "correct",
        value: "FW",
      };

      render(<Clue {...props} />);

      const container = screen.getByTestId("clue-container");
      expect(container.className).toContain("bg-green-500");
    });

    it("applies yellow background for partial state", () => {
      const props: FeedbackItem = {
        label: "Clubs",
        state: "partial",
        value: "arsenal",
      };

      render(<Clue {...props} />);

      const container = screen.getByTestId("clue-container");
      expect(container.className).toContain("bg-yellow-500");
    });

    it("applies gray background for wrong state", () => {
      const props: FeedbackItem = {
        label: "Position",
        state: "wrong",
        value: "GK",
      };

      render(<Clue {...props} />);

      const container = screen.getByTestId("clue-container");
      expect(container.className).toContain("bg-gray-500");
    });

    it("applies gray background for higher state", () => {
      const props: FeedbackItem = {
        label: "Age",
        state: "higher",
        value: 25,
      };

      render(<Clue {...props} />);

      const container = screen.getByTestId("clue-container");
      expect(container.className).toContain("bg-gray-500");
    });

    it("applies gray background for lower state", () => {
      const props: FeedbackItem = {
        label: "Age",
        state: "lower",
        value: 35,
      };

      render(<Clue {...props} />);

      const container = screen.getByTestId("clue-container");
      expect(container.className).toContain("bg-gray-500");
    });
  });

  describe("Nationality rendering", () => {
    it("renders flag background image for nationality", () => {
      const props: FeedbackItem = {
        label: "Nationality",
        state: "correct",
        value: "AR",
      };

      render(<Clue {...props} />);

      const container = screen.getByTestId("clue-container");
      const flagDiv = container.querySelector("div > div");
      expect(flagDiv).toHaveStyle({
        backgroundImage: "url(https://flagsapi.com/AR/flat/32.png)",
      });
    });
  });

  describe("Age rendering", () => {
    it("renders age value for correct state", () => {
      const props: FeedbackItem = {
        label: "Age",
        state: "correct",
        value: 30,
      };

      render(<Clue {...props} />);

      expect(screen.getByText("30")).toBeInTheDocument();
    });

    it("renders age with bracket indicator for higher hint", () => {
      const props: FeedbackItem = {
        label: "Age",
        state: "higher",
        value: 25,
      };

      render(<Clue {...props} />);

      expect(screen.getByText(/25/)).toBeInTheDocument();
      expect(screen.getByText(/]/)).toBeInTheDocument();
    });

    it("renders age with slash indicator for lower hint", () => {
      const props: FeedbackItem = {
        label: "Age",
        state: "lower",
        value: 35,
      };

      render(<Clue {...props} />);

      expect(screen.getByText(/35/)).toBeInTheDocument();
      expect(screen.getByText(/\//)).toBeInTheDocument();
    });
  });

  describe("Clubs rendering", () => {
    it("renders club logo image", () => {
      const props: FeedbackItem = {
        label: "Clubs",
        state: "correct",
        value: "arsenal, chelsea",
      };

      render(<Clue {...props} />);

      const img = screen.getByRole("img", { name: "Club logo" });
      expect(img).toHaveAttribute("src", "/mock-logos/arsenal.png");
    });

    it("uses first club from comma-separated list", () => {
      const props: FeedbackItem = {
        label: "Clubs",
        state: "partial",
        value: "barcelona, psg, inter miami",
      };

      render(<Clue {...props} />);

      const img = screen.getByRole("img", { name: "Club logo" });
      expect(img).toHaveAttribute("src", "/mock-logos/barcelona.png");
    });
  });

  describe("League rendering", () => {
    it("renders league logo image", () => {
      const props: FeedbackItem = {
        label: "League",
        state: "correct",
        value: "Premier League",
      };

      render(<Clue {...props} />);

      const img = screen.getByRole("img", { name: "League logo" });
      expect(img).toHaveAttribute("src", "/mock-leagues/Premier League.svg");
    });
  });

  describe("default rendering", () => {
    it("renders value directly for unknown labels", () => {
      const props: FeedbackItem = {
        label: "Position",
        state: "correct",
        value: "FW",
      };

      render(<Clue {...props} />);

      expect(screen.getByText("FW")).toBeInTheDocument();
    });
  });
});
