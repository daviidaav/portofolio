import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SectionHeading } from "../SectionHeading";

describe("SectionHeading", () => {
  it("renders eyebrow text", () => {
    render(<SectionHeading eyebrow="About" title="Title" />);
    expect(screen.getByText("About")).toBeInTheDocument();
  });

  it("renders title text", () => {
    render(<SectionHeading eyebrow="E" title="My Title" />);
    expect(screen.getByText("My Title")).toBeInTheDocument();
  });

  it("renders description when provided", () => {
    render(<SectionHeading eyebrow="E" title="T" description="A description" />);
    expect(screen.getByText("A description")).toBeInTheDocument();
  });

  it("does not render description paragraph when omitted", () => {
    const { container } = render(<SectionHeading eyebrow="E" title="T" />);
    const paragraphs = container.querySelectorAll("p");
    expect(paragraphs).toHaveLength(0);
  });

  it("renders title inside an h2", () => {
    render(<SectionHeading eyebrow="E" title="Heading" />);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveTextContent("Heading");
  });
});
