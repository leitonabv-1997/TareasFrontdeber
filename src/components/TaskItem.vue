<script setup lang="ts">
import type { Task } from '@/types/task'

defineProps<{
  task: Task
}>()

const emit = defineEmits<{
  toggle: [id: number]
  edit: [task: Task]
  delete: [id: number]
}>()
</script>

<template>
  <li class="task-item" :class="{ completed: task.completed }">
    <div class="task-content">
      <input
        type="checkbox"
        class="task-checkbox"
        :checked="task.completed"
        :aria-label="`Marcar ${task.title} como completada`"
        @change="emit('toggle', task.id)"
      />
      <div class="task-text">
        <h3 class="task-title">{{ task.title }}</h3>
        <p v-if="task.description" class="task-description">{{ task.description }}</p>
      </div>
    </div>

    <div class="task-actions">
      <button type="button" class="btn btn-secondary btn-sm" @click="emit('edit', task)">
        Editar
      </button>
      <button type="button" class="btn btn-danger btn-sm" @click="emit('delete', task.id)">
        Eliminar
      </button>
    </div>
  </li>
</template>

<style scoped>
.task-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

.task-content {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  flex: 1;
}

.task-checkbox {
  margin-top: 0.25rem;
  width: 1rem;
  height: 1rem;
  cursor: pointer;
}

.task-text {
  flex: 1;
}

.task-title {
  font-size: 1rem;
  font-weight: 600;
  color: #0f172a;
}

.task-description {
  margin-top: 0.25rem;
  font-size: 0.9rem;
  color: #475569;
  white-space: pre-wrap;
}

.task-item.completed .task-title,
.task-item.completed .task-description {
  text-decoration: line-through;
  color: #94a3b8;
}

.task-actions {
  display: flex;
  gap: 0.5rem;
  flex-shrink: 0;
}

@media (max-width: 520px) {
  .task-item {
    flex-direction: column;
  }

  .task-actions {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>
