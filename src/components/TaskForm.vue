<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Task, TaskPayload } from '@/types/task'

const props = defineProps<{
  editingTask: Task | null
}>()

const emit = defineEmits<{
  save: [payload: TaskPayload]
  cancel: []
}>()

const title = ref('')
const description = ref('')

watch(
  () => props.editingTask,
  (task) => {
    if (task) {
      title.value = task.title
      description.value = task.description
    } else {
      title.value = ''
      description.value = ''
    }
  },
  { immediate: true },
)

function handleSubmit() {
  const cleanTitle = title.value.trim()
  if (!cleanTitle) return

  emit('save', {
    title: cleanTitle,
    description: description.value.trim(),
  })

  if (!props.editingTask) {
    title.value = ''
    description.value = ''
  }
}

function handleCancel() {
  title.value = ''
  description.value = ''
  emit('cancel')
}
</script>

<template>
  <form class="task-form" @submit.prevent="handleSubmit">
    <h2>{{ editingTask ? 'Editar tarea' : 'Nueva tarea' }}</h2>

    <div class="form-group">
      <label for="task-title">Título</label>
      <input
        id="task-title"
        v-model="title"
        type="text"
        placeholder="Ej. Comprar ingredientes"
        required
      />
    </div>

    <div class="form-group">
      <label for="task-description">Descripción (opcional)</label>
      <textarea
        id="task-description"
        v-model="description"
        rows="3"
        placeholder="Detalles de la tarea..."
      ></textarea>
    </div>

    <div class="form-actions">
      <button type="submit" class="btn btn-primary">
        {{ editingTask ? 'Guardar cambios' : 'Agregar tarea' }}
      </button>
      <button
        v-if="editingTask"
        type="button"
        class="btn btn-secondary"
        @click="handleCancel"
      >
        Cancelar
      </button>
    </div>
  </form>
</template>

<style scoped>
.task-form {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.25rem;
  margin-bottom: 1.5rem;
}

.task-form h2 {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  color: #1e293b;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 0.9rem;
}

.form-group label {
  font-size: 0.9rem;
  font-weight: 500;
  color: #334155;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.6rem 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-family: inherit;
  font-size: 0.95rem;
  color: #0f172a;
  background-color: #ffffff;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #2563eb;
}

.form-actions {
  display: flex;
  gap: 0.5rem;
}
</style>
