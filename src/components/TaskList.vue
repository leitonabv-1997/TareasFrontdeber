<script setup lang="ts">
import type { Task } from '@/types/task'
import TaskItem from './TaskItem.vue'

defineProps<{
  tasks: Task[]
}>()

const emit = defineEmits<{
  toggle: [id: number]
  edit: [task: Task]
  delete: [id: number]
}>()
</script>

<template>
  <section class="task-list-section">
    <div class="list-header">
      <h2>Mis tareas</h2>
      <span class="task-count">{{ tasks.length }} {{ tasks.length === 1 ? 'tarea' : 'tareas' }}</span>
    </div>

    <p v-if="tasks.length === 0" class="empty-state">
      No hay tareas todavía. Crea la primera arriba.
    </p>

    <ul v-else class="task-list">
      <TaskItem
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @toggle="emit('toggle', $event)"
        @edit="emit('edit', $event)"
        @delete="emit('delete', $event)"
      />
    </ul>
  </section>
</template>

<style scoped>
.list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}

.list-header h2 {
  font-size: 1.1rem;
  color: #1e293b;
}

.task-count {
  font-size: 0.85rem;
  color: #64748b;
}

.task-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.empty-state {
  text-align: center;
  padding: 2rem 1rem;
  background-color: #ffffff;
  border: 1px dashed #cbd5e1;
  border-radius: 8px;
  color: #64748b;
  font-size: 0.95rem;
}
</style>
