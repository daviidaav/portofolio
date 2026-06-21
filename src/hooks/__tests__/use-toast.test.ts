import * as React from "react";
import { describe, it, expect, beforeEach } from "vitest";
import { reducer } from "../use-toast";

const makeToast = (id: string, open = true) =>
  ({ id, open } as Parameters<typeof reducer>[0]["toasts"][number]);

describe("use-toast reducer", () => {
  let state: { toasts: ReturnType<typeof makeToast>[] };

  beforeEach(() => {
    state = { toasts: [] };
  });

  it("ADD_TOAST adds a toast", () => {
    const toast = makeToast("1");
    const next = reducer(state, { type: "ADD_TOAST", toast });
    expect(next.toasts).toHaveLength(1);
    expect(next.toasts[0].id).toBe("1");
  });

  it("ADD_TOAST enforces limit of 1", () => {
    state = { toasts: [makeToast("existing")] };
    const next = reducer(state, { type: "ADD_TOAST", toast: makeToast("new") });
    expect(next.toasts).toHaveLength(1);
    expect(next.toasts[0].id).toBe("new");
  });

  it("ADD_TOAST prepends new toast", () => {
    const next = reducer(state, { type: "ADD_TOAST", toast: makeToast("first") });
    expect(next.toasts[0].id).toBe("first");
  });

  it("UPDATE_TOAST updates matching toast", () => {
    const original = { ...makeToast("1"), title: "Old" as React.ReactNode };
    state = { toasts: [original] };
    const next = reducer(state, {
      type: "UPDATE_TOAST",
      toast: { id: "1", title: "Updated" },
    });
    expect(next.toasts[0].title).toBe("Updated");
    expect(next.toasts[0].id).toBe("1");
  });

  it("UPDATE_TOAST does not modify non-matching toasts", () => {
    const original = { ...makeToast("1"), title: "Keep" as React.ReactNode };
    state = { toasts: [original] };
    const next = reducer(state, {
      type: "UPDATE_TOAST",
      toast: { id: "999", title: "Nope" },
    });
    expect(next.toasts[0].title).toBe("Keep");
  });

  it("DISMISS_TOAST sets open to false for specific id", () => {
    state = { toasts: [makeToast("1", true)] };
    const next = reducer(state, { type: "DISMISS_TOAST", toastId: "1" });
    expect(next.toasts[0].open).toBe(false);
  });

  it("DISMISS_TOAST without id dismisses all", () => {
    state = { toasts: [makeToast("1", true)] };
    const next = reducer(state, { type: "DISMISS_TOAST" });
    expect(next.toasts.every((t) => t.open === false)).toBe(true);
  });

  it("REMOVE_TOAST removes specific toast", () => {
    state = { toasts: [makeToast("1")] };
    const next = reducer(state, { type: "REMOVE_TOAST", toastId: "1" });
    expect(next.toasts).toHaveLength(0);
  });

  it("REMOVE_TOAST without id removes all", () => {
    state = { toasts: [makeToast("1")] };
    const next = reducer(state, { type: "REMOVE_TOAST", toastId: undefined });
    expect(next.toasts).toHaveLength(0);
  });
});
