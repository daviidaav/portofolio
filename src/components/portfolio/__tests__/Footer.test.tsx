import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "../Footer";

describe("Footer", () => {
  it("renders copyright with current year", () => {
    render(<Footer />);
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });

  it("renders the author name", () => {
    render(<Footer />);
    expect(screen.getByText(/Dava Rizky Pratama/)).toBeInTheDocument();
  });

  it("renders the portfolio tagline", () => {
    render(<Footer />);
    expect(screen.getByText(/Automation Portfolio/)).toBeInTheDocument();
  });

  it("renders a footer element", () => {
    const { container } = render(<Footer />);
    expect(container.querySelector("footer")).toBeInTheDocument();
  });
});
