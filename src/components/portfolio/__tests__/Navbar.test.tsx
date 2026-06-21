import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Navbar } from "../Navbar";

describe("Navbar", () => {
  beforeEach(() => {
    vi.stubGlobal("scrollY", 0);
  });

  it("renders all navigation links", () => {
    render(<Navbar />);
    const expectedLabels = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];
    expectedLabels.forEach((label) => {
      expect(screen.getAllByText(label).length).toBeGreaterThan(0);
    });
  });

  it("renders Download CV button", () => {
    render(<Navbar />);
    const cvLinks = screen.getAllByText("Download CV");
    expect(cvLinks.length).toBeGreaterThan(0);
  });

  it("renders the mobile menu toggle button", () => {
    render(<Navbar />);
    expect(screen.getByLabelText("Toggle menu")).toBeInTheDocument();
  });

  it("toggles mobile menu on button click", () => {
    render(<Navbar />);
    const toggle = screen.getByLabelText("Toggle menu");

    // Menu closed initially - desktop link + sr-only "Home" exist
    const initialLinks = screen.getAllByText("Home");
    const initialCount = initialLinks.length;

    // Open menu
    fireEvent.click(toggle);
    // Now mobile links appear too
    expect(screen.getAllByText("Home").length).toBe(initialCount + 1);

    // Close menu
    fireEvent.click(toggle);
    expect(screen.getAllByText("Home").length).toBe(initialCount);
  });

  it("closes mobile menu when a link is clicked", () => {
    render(<Navbar />);
    fireEvent.click(screen.getByLabelText("Toggle menu"));
    expect(screen.getAllByText("About")).toHaveLength(2);

    // Click one of the mobile links
    const mobileLinks = screen.getAllByText("About");
    fireEvent.click(mobileLinks[1]);
    expect(screen.getAllByText("About")).toHaveLength(1);
  });

  it("applies glass styling when scrolled", () => {
    render(<Navbar />);
    const header = screen.getByRole("banner");
    expect(header.className).toContain("bg-transparent");

    vi.stubGlobal("scrollY", 50);
    fireEvent.scroll(window);
    expect(header.className).toContain("glass");
  });
});
