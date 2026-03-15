<script setup lang="ts">
import type { Todo } from "~/types/note";

defineProps<{
  todos: Todo[];
}>();

defineEmits<{
  (e: "add"): void;
  (e: "remove", id: string): void;
}>();
</script>

<template>
  <div>
    <div class="todo-item" v-for="todo in todos" :key="todo.id">
      <input type="checkbox" v-model="todo.completed" />

      <input
        class="todo-item__input"
        v-model="todo.text"
        placeholder="Введите задачу"
      />

      <button class="todo-delete" @click="$emit('remove', todo.id)">
        Удалить
      </button>
    </div>

    <button class="add-btn" @click="$emit('add')">+ Добавить дело</button>
  </div>
</template>

<style lang="scss" scoped>
.todo-item {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  padding: 8px 10px;
  border-radius: 6px;
  transition: background 0.15s;
}

.todo-item:hover {
  background: #f7f7f7;
}

.todo-item input[type="checkbox"] {
  width: 16px;
  height: 16px;
  cursor: pointer;
}

.todo-item__input {
  flex: 1;
  padding: 6px 8px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
}

.todo-item__input:focus {
  outline: none;
  border-color: #4caf50;
}

.todo-delete {
  border: none;
  background: #f44336;
  color: white;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  transition: background 0.2s;
}

.todo-delete:hover {
  background: #e53935;
}

.add-btn {
  margin-top: 12px;
  border: none;
  background: #4caf50;
  color: white;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.add-btn:hover {
  background: #43a047;
}
</style>
