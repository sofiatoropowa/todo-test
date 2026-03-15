<script setup lang="ts">
const store = useNotesStore();
const router = useRouter();

onMounted(() => {
  store.load();
});

function createNote() {
  const id = crypto.randomUUID();
  router.push(`/note/${id}`);
}
</script>

<template>
  <div class="page">
    <div class="notes-card">
      <div class="header">
        <h1>Мои заметки</h1>

        <button class="btn-create" @click="createNote">
          + Создать заметку
        </button>
      </div>

      <div v-if="!store.notes.length" class="empty">Заметок пока нет</div>

      <div v-else class="notes-grid">
        <NoteCard v-for="note in store.notes" :key="note.id" :note="note" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.notes-card {
  width: 100%;
  max-width: 800px;
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
}

.btn-create {
  background: #4caf50;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.btn-create:hover {
  background: #43a047;
}

.empty {
  text-align: center;
  padding: 40px;
  color: #777;
}

.notes-grid {
  display: flex;
  flex-direction: column;
  gap: 15px;
}
</style>
