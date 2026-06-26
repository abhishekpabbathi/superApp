import { create } from "zustand";

const savedUser = JSON.parse(localStorage.getItem("superApp_user") || "null");
const savedCategories = JSON.parse(localStorage.getItem("superApp_categories") || "[]");
const savedNotes = localStorage.getItem("superApp_notes") || "";

export const useStore = create((set) => ({
  user: savedUser,
  categories: savedCategories,
  notes: savedNotes,

  setUser: (user) => {
    localStorage.setItem("superApp_user", JSON.stringify(user));
    set({ user });
  },

  setCategories: (categories) => {
    localStorage.setItem("superApp_categories", JSON.stringify(categories));
    set({ categories });
  },

  setNotes: (notes) => {
    localStorage.setItem("superApp_notes", notes);
    set({ notes });
  },
}));
