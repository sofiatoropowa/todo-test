<script setup lang="ts">
defineProps({
  todo: Object,
});

defineEmits(["delete"]);
</script>

<template>
  <div class="todo">
    <input type="checkbox" v-model="todo.completed" />

    <input v-model="todo.text" />

    <button @click="$emit('delete')">удалить</button>
  </div>
</template>
