import { reducer } from "@/hooks/use-toast";

type ToasterToast = {
  id: string;
  title?: string;
  description?: string;
  open?: boolean;
};

type State = { toasts: ToasterToast[] };

describe("use-toast reducer", () => {
  const emptyState: State = { toasts: [] };

  describe("ADD_TOAST", () => {
    it("adds a toast to an empty list", () => {
      const toast = { id: "1", title: "Hello" };
      const result = reducer(emptyState, { type: "ADD_TOAST", toast } as any);
      expect(result.toasts).toHaveLength(1);
      expect(result.toasts[0]).toEqual(toast);
    });

    it("prepends new toast (newest first)", () => {
      const state: State = { toasts: [{ id: "1", title: "First" }] };
      const newToast = { id: "2", title: "Second" };
      const result = reducer(state, {
        type: "ADD_TOAST",
        toast: newToast,
      } as any);
      expect(result.toasts[0].id).toBe("2");
    });

    it("enforces the toast limit of 1", () => {
      const state: State = { toasts: [{ id: "1", title: "First" }] };
      const newToast = { id: "2", title: "Second" };
      const result = reducer(state, {
        type: "ADD_TOAST",
        toast: newToast,
      } as any);
      expect(result.toasts).toHaveLength(1);
      expect(result.toasts[0].id).toBe("2");
    });
  });

  describe("UPDATE_TOAST", () => {
    it("updates an existing toast by id", () => {
      const state: State = {
        toasts: [{ id: "1", title: "Original" }],
      };
      const result = reducer(state, {
        type: "UPDATE_TOAST",
        toast: { id: "1", title: "Updated" },
      } as any);
      expect(result.toasts[0].title).toBe("Updated");
    });

    it("does not modify other toasts", () => {
      const state: State = {
        toasts: [{ id: "1", title: "Keep" }],
      };
      const result = reducer(state, {
        type: "UPDATE_TOAST",
        toast: { id: "999", title: "Nope" },
      } as any);
      expect(result.toasts[0].title).toBe("Keep");
    });

    it("merges partial updates", () => {
      const state: State = {
        toasts: [{ id: "1", title: "Title", description: "Desc" }],
      };
      const result = reducer(state, {
        type: "UPDATE_TOAST",
        toast: { id: "1", description: "New Desc" },
      } as any);
      expect(result.toasts[0].title).toBe("Title");
      expect(result.toasts[0].description).toBe("New Desc");
    });
  });

  describe("DISMISS_TOAST", () => {
    it("sets open to false for a specific toast", () => {
      const state: State = {
        toasts: [{ id: "1", title: "Test", open: true }],
      };
      const result = reducer(state, {
        type: "DISMISS_TOAST",
        toastId: "1",
      });
      expect(result.toasts[0].open).toBe(false);
    });

    it("dismisses all toasts when no toastId is provided", () => {
      const state: State = {
        toasts: [{ id: "1", open: true }],
      };
      const result = reducer(state, { type: "DISMISS_TOAST" });
      expect(result.toasts.every((t) => t.open === false)).toBe(true);
    });

    it("only dismisses the targeted toast", () => {
      const state: State = {
        toasts: [{ id: "1", open: true }],
      };
      const result = reducer(state, {
        type: "DISMISS_TOAST",
        toastId: "999",
      });
      expect(result.toasts[0].open).toBe(true);
    });
  });

  describe("REMOVE_TOAST", () => {
    it("removes a specific toast by id", () => {
      const state: State = {
        toasts: [{ id: "1", title: "Test" }],
      };
      const result = reducer(state, {
        type: "REMOVE_TOAST",
        toastId: "1",
      });
      expect(result.toasts).toHaveLength(0);
    });

    it("removes all toasts when no toastId is provided", () => {
      const state: State = {
        toasts: [{ id: "1" }],
      };
      const result = reducer(state, { type: "REMOVE_TOAST" });
      expect(result.toasts).toHaveLength(0);
    });

    it("does not remove non-matching toasts", () => {
      const state: State = {
        toasts: [{ id: "1", title: "Keep" }],
      };
      const result = reducer(state, {
        type: "REMOVE_TOAST",
        toastId: "999",
      });
      expect(result.toasts).toHaveLength(1);
      expect(result.toasts[0].id).toBe("1");
    });
  });
});
