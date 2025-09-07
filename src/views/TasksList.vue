<template>
  <div class="about">
    <h1>Tasks</h1>
    <div class="tasksContainer">
      <TaskItem v-for="(task, index) in store.tasks" :key="index" :task="task" />
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { onMounted } from 'vue'
import { tasksStore } from '@/stores/TaskStore.ts'
import TaskItem from '@/components/TaskItem.vue'

const store = tasksStore()

const fetchTasks = () => {
  axios.get(`${import.meta.env.VITE_API_URL}/tasks`)
    .then((response) => {
      // store.setTasks(response.data)
    })
}

onMounted(fetchTasks)

</script>

<style>
.about {
  height: 100%;
  display: flex;
  padding: 20px;
  flex-direction: column;
  width: 100%;

  .tasksContainer {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: start;
    height: 100%;
    overflow-y: scroll;
    gap: 35px;
    width: 100%;

  }
}
</style>
