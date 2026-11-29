<script setup lang="ts">
import { onMounted, ref } from 'vue'
import TaskForm from '@/components/TaskForm.vue'
import TaskList from '@/components/TaskList.vue'
import * as taskService from '@/services/taskService'
import type { Task, TaskPayload } from '@/types/task'

const tasks = ref<Task[]>([])
const editingTask = ref<Task | null>(null)
const isLoading = ref(false)
const errorMessage = ref('')

async function loadTasks() {
  isLoading.value = true
  errorMessage.value = ''
  try {
    tasks.value = await taskService.getTasks()
  } catch (error) {
    errorMessage.value =
      error instanceof Error ? error.message : 'No se pudieron cargar las tareas'
  } finally {
    isLoading.value = false
  }
}

async function handleSaveTask(payload: TaskPayload) {
  errorMessage.value = ''
  try {
    if (editingTask.value) {
      const updated = await taskService.updateTask(editingTask.value.id, payload)
      tasks.value = tasks.value.map((task) => (task.id === updated.id ? updated : task))
      editingTask.value = null
      return
    }

    const created = await taskService.createTask(payload)
    tasks.value.unshift(created)
  } catch (error) {
    errorMessage.value =
      error instanceof Error ? error.message : 'No se pudo guardar la tarea'
  }
}

function handleEditTask(task: Task) {
  editingTask.value = task
}

function handleCancelEdit() {
  editingTask.value = null
}

async function handleToggleTask(id: number) {
  const current = tasks.value.find((task) => task.id === id)
  if (!current) return

  errorMessage.value = ''
  try {
    const updated = await taskService.updateTask(id, { completed: !current.completed })
    tasks.value = tasks.value.map((task) => (task.id === updated.id ? updated : task))
  } catch (error) {
    errorMessage.value =
      error instanceof Error ? error.message : 'No se pudo actualizar la tarea'
  }
}

async function handleDeleteTask(id: number) {
  errorMessage.value = ''
  try {
    await taskService.deleteTask(id)
    tasks.value = tasks.value.filter((task) => task.id !== id)
    if (editingTask.value?.id === id) {
      editingTask.value = null
    }
  } catch (error) {
    errorMessage.value =
      error instanceof Error ? error.message : 'No se pudo eliminar la tarea'
  }
}

onMounted(loadTasks)
</script>

<template>
  <main class="container">
    <p v-if="errorMessage" class="alert-error">{{ errorMessage }}</p>

    <TaskForm
      :editing-task="editingTask"
      @save="handleSaveTask"
      @cancel="handleCancelEdit"
    />

    <p v-if="isLoading" class="loading-text">Cargando tareas...</p>

    <TaskList
      v-else
      :tasks="tasks"
      @toggle="handleToggleTask"
      @edit="handleEditTask"
      @delete="handleDeleteTask"
    />
  </main>
</template>

<style scoped>
.alert-error {
  margin-bottom: 1rem;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  background-color: #fee2e2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 0.9rem;
}

.loading-text {
  text-align: center;
  padding: 1.5rem;
  color: #64748b;
  font-size: 0.95rem;
}
</style>
