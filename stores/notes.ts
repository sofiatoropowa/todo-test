import { defineStore } from "pinia";
import type { Note } from "~/types/note";

export const useNotesStore = defineStore("notes", () => {
  const notes = ref<Note[]>([]);

  function load() {
    const saved = localStorage.getItem("notes");
    if (saved) {
      notes.value = JSON.parse(saved);
    }
  }

  function save() {
    localStorage.setItem("notes", JSON.stringify(notes.value));
  }

  function addNote(note: Note) {
    notes.value.push(note);
    save();
  }

  function updateNote(updated: Note) {
    const index = notes.value.findIndex((n) => n.id === updated.id);

    if (index !== -1) {
      notes.value[index] = updated;
      save();
    }
  }

  function deleteNote(id: string) {
    notes.value = notes.value.filter((n) => n.id !== id);
    save();
  }

  return {
    notes,
    load,
    addNote,
    updateNote,
    deleteNote,
  };
});
