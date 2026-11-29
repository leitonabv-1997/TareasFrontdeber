<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="app-layout">
    <header class="app-header">
      <h1>App de Tareas</h1>
    </header>

    <RouterView />
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  padding: 2rem 1rem;
}

.app-header {
  max-width: 680px;
  margin: 0 auto 1.5rem;
}

.app-header h1 {
  font-size: 1.75rem;
  color: #0f172a;
}
</style>
