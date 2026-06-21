import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { Contact } from "../Contact";

let observeCallback: (entries: Array<{ isIntersecting: boolean }>) => void;

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    vi.fn().mockImplementation((cb: typeof observeCallback) => {
      observeCallback = cb;
      return {
        observe: vi.fn(),
        unobserve: vi.fn(),
        disconnect: vi.fn(),
      };
    })
  );
});

describe("Contact", () => {
  it("renders the section heading", () => {
    render(<Contact />);
    expect(screen.getByText("Contact")).toBeInTheDocument();
    expect(screen.getByText(/build something reliable/)).toBeInTheDocument();
  });

  it("renders all contact channels", () => {
    render(<Contact />);
    expect(screen.getAllByText("Email").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("LinkedIn")).toBeInTheDocument();
    expect(screen.getByText("WhatsApp")).toBeInTheDocument();
    expect(screen.getByText("Location")).toBeInTheDocument();
  });

  it("renders the contact form fields", () => {
    render(<Contact />);
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
  });

  it("renders the submit button", () => {
    render(<Contact />);
    expect(screen.getByRole("button", { name: /Send Message/i })).toBeInTheDocument();
  });

  it("renders email link with mailto href", () => {
    render(<Contact />);
    const emailLink = screen.getByText("dava84984@gmail.com").closest("a");
    expect(emailLink).toHaveAttribute("href", "mailto:dava84984@gmail.com");
  });

  it("renders location without a link", () => {
    render(<Contact />);
    const locationText = screen.getByText(/Banyumas, Central Java/);
    expect(locationText.closest("a")).toBeNull();
  });
});
