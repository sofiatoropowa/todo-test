<script setup lang="ts">
import type { Note } from "~/types/note";

const props = defineProps<{
  note: Note;
}>();

const router = useRouter();
const store = useNotesStore();

const showConfirm = ref(false);

function openNote() {
  router.push(`/note/${props.note.id}`);
}

function askDelete() {
  showConfirm.value = true;
}

function confirmDelete() {
  store.deleteNote(props.note.id);
  showConfirm.value = false;
}

function cancelDelete() {
  showConfirm.value = false;
}
</script>

<template>
  <div class="note-card">
    <h3 class="title" @click="openNote">
      {{ props.note.title || "Без названия" }}
    </h3>

    <ul class="todo-preview">
      <li v-for="todo in props.note.todos.slice(0, 3)" :key="todo.id">
        <span class="check">
          {{ todo.completed ? "✔" : "○" }}
        </span>
        {{ todo.text }}
      </li>
    </ul>

    <div class="btns-wrap">
      <button class="btn edit" @click="openNote">Редактировать</button>

      <button class="btn delete" @click="askDelete">Удалить</button>
    </div>

    <div v-if="showConfirm" class="modal-overlay">
      <div class="modal">
        <p>Удалить заметку?</p>

        <div class="modal-buttons">
          <button class="btn confirm" @click="confirmDelete">Да</button>

          <button class="btn cancel" @click="cancelDelete">Отмена</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.note-card {
  border-radius: 10px;
  border: 1px solid #eee;
  padding: 18px;
  background: #fafafa;
  transition: 0.2s;
}

.note-card:hover {
  background: #f5f5f5;
  transform: translateY(-2px);
}

.title {
  margin: 0 0 10px;
  cursor: pointer;
}

.todo-preview {
  padding-left: 15px;
  margin-bottom: 15px;
  color: #555;
}

.check {
  margin-right: 6px;
}

.btns-wrap {
  display: flex;
  gap: 10px;
}

.btn {
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
}

.edit {
  background: #4caf50;
  color: white;
}

.edit:hover {
  background: #43a047;
}

.delete {
  background: #f44336;
  color: white;
}

.delete:hover {
  background: #e53935;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal {
  background: white;
  padding: 20px;
  border-radius: 8px;
  width: 260px;
  text-align: center;
}

.modal-buttons {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 15px;
}

.confirm {
  background: #f44336;
  color: white;
}

.cancel {
  background: #e0e0e0;
}
</style>
