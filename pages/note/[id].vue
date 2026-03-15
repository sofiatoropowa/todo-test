<script setup lang="ts">
import type { Note } from "~/types/note";

const route = useRoute();
const router = useRouter();
const store = useNotesStore();

const note = ref<Note | null>(null);
const showCancelModal = ref(false);

onMounted(() => {
  store.load();

  const existing = store.notes.find((n) => n.id === route.params.id);

  if (existing) {
    note.value = {
      ...existing,
      todos: [...existing.todos],
    };
  } else {
    note.value = {
      id: String(route.params.id),
      title: "",
      todos: [],
    };
  }
});

function save() {
  if (!note.value) return;

  const existing = store.notes.find((n) => n.id === note.value.id);

  if (existing) {
    store.updateNote(note.value);
  } else {
    store.addNote(note.value);
  }

  router.push("/");
}

function addTodo() {
  if (!note.value) return;

  note.value.todos.push({
    id: crypto.randomUUID(),
    text: "",
    completed: false,
  });
}

function removeTodo(id: string) {
  if (!note.value) return;

  note.value.todos = note.value.todos.filter((t) => t.id !== id);
}

function confirmCancel() {
  router.push("/");
}
</script>

<template>
  <div v-if="note" class="page">
    <div class="editor-card">
      <h1 class="title">Заметка</h1>

      <input
        class="note-input"
        v-model="note.title"
        placeholder="Введите название заметки"
      />

      <TodoList :todos="note.todos" @add="addTodo" @remove="removeTodo" />

      <div class="actions">
        <button class="btn save" @click="save">Сохранить</button>

        <button class="btn cancel" @click="showCancelModal = true">
          Отмена
        </button>
      </div>
    </div>

    <!-- Cancel Modal -->
    <div v-if="showCancelModal" class="modal">
      <div class="modal-content">
        <p>Вы уверены, что хотите отменить редактирование?</p>

        <div class="modal-actions">
          <button class="btn save" @click="confirmCancel">Да</button>

          <button class="btn cancel" @click="showCancelModal = false">
            Нет
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.editor-card {
  width: 100%;
  max-width: 600px;
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
}

.title {
  margin-bottom: 20px;
}

.note-input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  margin-bottom: 20px;
  font-size: 16px;
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.btn {
  padding: 10px 16px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 14px;
}

.save {
  background: #4caf50;
  color: white;
}

.save:hover {
  background: #43a047;
}

.cancel {
  background: #e0e0e0;
}

.cancel:hover {
  background: #d5d5d5;
}

.modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 24px;
  border-radius: 10px;
  width: 320px;
  text-align: center;
}

.modal-actions {
  margin-top: 16px;
  display: flex;
  gap: 10px;
  justify-content: center;
}
</style>
