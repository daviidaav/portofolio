import { describe, it, expect, vi, beforeEach } from "vitest";
import { render } from "@testing-library/react";
import { Reveal } from "../Reveal";

let observeCallback: (entries: Array<{ isIntersecting: boolean }>) => void;
let mockObserve: ReturnType<typeof vi.fn>;
let mockUnobserve: ReturnType<typeof vi.fn>;
let mockDisconnect: ReturnType<typeof vi.fn>;

beforeEach(() => {
  mockObserve = vi.fn();
  mockUnobserve = vi.fn();
  mockDisconnect = vi.fn();

  vi.stubGlobal(
    "IntersectionObserver",
    vi.fn().mockImplementation((cb: typeof observeCallback) => {
      observeCallback = cb;
      return {
        observe: mockObserve,
        unobserve: mockUnobserve,
        disconnect: mockDisconnect,
      };
    })
  );
});

describe("Reveal", () => {
  it("renders children", () => {
    const { getByText } = render(<Reveal>Hello</Reveal>);
    expect(getByText("Hello")).toBeInTheDocument();
  });

  it("wraps children in a div with class 'reveal'", () => {
    const { container } = render(<Reveal>Content</Reveal>);
    expect(container.firstChild).toHaveClass("reveal");
  });

  it("observes the wrapper element", () => {
    render(<Reveal>Test</Reveal>);
    expect(mockObserve).toHaveBeenCalledTimes(1);
  });

  it("adds 'visible' class when intersecting", () => {
    vi.useFakeTimers();
    const { container } = render(<Reveal>Test</Reveal>);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.classList.contains("visible")).toBe(false);

    observeCallback([{ isIntersecting: true }]);
    vi.advanceTimersByTime(0);

    expect(wrapper.classList.contains("visible")).toBe(true);
    vi.useRealTimers();
  });

  it("unobserves after becoming visible", () => {
    vi.useFakeTimers();
    render(<Reveal>Test</Reveal>);
    observeCallback([{ isIntersecting: true }]);
    vi.advanceTimersByTime(0);
    expect(mockUnobserve).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it("respects delay prop", () => {
    vi.useFakeTimers();
    const { container } = render(<Reveal delay={200}>Delayed</Reveal>);
    const wrapper = container.firstChild as HTMLElement;

    observeCallback([{ isIntersecting: true }]);
    vi.advanceTimersByTime(100);
    expect(wrapper.classList.contains("visible")).toBe(false);

    vi.advanceTimersByTime(100);
    expect(wrapper.classList.contains("visible")).toBe(true);
    vi.useRealTimers();
  });

  it("does not add visible class when not intersecting", () => {
    vi.useFakeTimers();
    const { container } = render(<Reveal>Test</Reveal>);
    const wrapper = container.firstChild as HTMLElement;

    observeCallback([{ isIntersecting: false }]);
    vi.advanceTimersByTime(1000);

    expect(wrapper.classList.contains("visible")).toBe(false);
    vi.useRealTimers();
  });

  it("disconnects observer on unmount", () => {
    const { unmount } = render(<Reveal>Test</Reveal>);
    unmount();
    expect(mockDisconnect).toHaveBeenCalled();
  });
});
