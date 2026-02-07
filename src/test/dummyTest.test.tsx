import { render, screen } from "@testing-library/react";
import { describe, it } from "vitest";
import App from "../App";

describe("Renders App", () => {
  it("Renders App Component", () => {
    render(<App />);

    screen.debug();
  });
});
