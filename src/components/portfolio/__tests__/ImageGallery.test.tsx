import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ImageGallery } from "../ImageGallery";

describe("ImageGallery", () => {
  it("returns null for empty images array", () => {
    const { container } = render(<ImageGallery images={[]} title="Test" />);
    expect(container.firstChild).toBeNull();
  });

  it("renders single image without carousel controls", () => {
    render(<ImageGallery images={["/img.jpg"]} title="Single" />);
    const img = screen.getByAltText("Single");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/img.jpg");
    expect(screen.queryByLabelText("Previous image")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Next image")).not.toBeInTheDocument();
  });

  it("renders carousel controls for multiple images", () => {
    render(<ImageGallery images={["/a.jpg", "/b.jpg", "/c.jpg"]} title="Multi" />);
    expect(screen.getByLabelText("Previous image")).toBeInTheDocument();
    expect(screen.getByLabelText("Next image")).toBeInTheDocument();
  });

  it("shows first image by default", () => {
    render(<ImageGallery images={["/a.jpg", "/b.jpg"]} title="Gallery" />);
    const img = screen.getByAltText("Gallery - Image 1");
    expect(img).toHaveAttribute("src", "/a.jpg");
  });

  it("navigates to next image on next click", () => {
    render(<ImageGallery images={["/a.jpg", "/b.jpg"]} title="Gallery" />);
    fireEvent.click(screen.getByLabelText("Next image"));
    const img = screen.getByAltText("Gallery - Image 2");
    expect(img).toHaveAttribute("src", "/b.jpg");
  });

  it("navigates to previous image (wraps around)", () => {
    render(<ImageGallery images={["/a.jpg", "/b.jpg"]} title="Gallery" />);
    fireEvent.click(screen.getByLabelText("Previous image"));
    const img = screen.getByAltText("Gallery - Image 2");
    expect(img).toHaveAttribute("src", "/b.jpg");
  });

  it("wraps from last to first on next", () => {
    render(<ImageGallery images={["/a.jpg", "/b.jpg"]} title="Gallery" />);
    fireEvent.click(screen.getByLabelText("Next image"));
    fireEvent.click(screen.getByLabelText("Next image"));
    const img = screen.getByAltText("Gallery - Image 1");
    expect(img).toHaveAttribute("src", "/a.jpg");
  });

  it("renders indicator dots for each image", () => {
    render(<ImageGallery images={["/a.jpg", "/b.jpg", "/c.jpg"]} title="Dots" />);
    const dots = screen.getAllByLabelText(/Go to image/);
    expect(dots).toHaveLength(3);
  });

  it("navigates to specific image via indicator dot", () => {
    render(<ImageGallery images={["/a.jpg", "/b.jpg", "/c.jpg"]} title="Dots" />);
    fireEvent.click(screen.getByLabelText("Go to image 3"));
    expect(screen.getByAltText("Dots - Image 3")).toHaveAttribute("src", "/c.jpg");
  });

  it("displays image counter", () => {
    render(<ImageGallery images={["/a.jpg", "/b.jpg"]} title="Counter" />);
    expect(screen.getByText("1 / 2")).toBeInTheDocument();
  });

  it("applies custom objectPosition", () => {
    render(
      <ImageGallery
        images={["/a.jpg"]}
        title="Pos"
        objectPositions={["center 20%"]}
      />
    );
    const img = screen.getByAltText("Pos");
    expect(img.style.objectPosition).toBe("center 20%");
  });

  it("defaults objectPosition to center", () => {
    render(<ImageGallery images={["/a.jpg"]} title="Default" />);
    const img = screen.getByAltText("Default");
    expect(img.style.objectPosition).toBe("center");
  });
});
