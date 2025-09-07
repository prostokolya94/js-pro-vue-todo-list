<template>
  <div class="page-wrapper">
    <div class="about">
      {{ currentTask.description }}
    </div>
    <div class="comments">
      <div  class="comment" v-for="comment in currentTask.comments" :key="comment.id" >
        {{`${comment.author.name}: ${comment.content}`}}
      </div>
      <span v-if="currentTask.comments.length === 0">Пока нет комментариев</span>
    </div>
    <input type="text" placeholder="Ваш комментарий">
    <button>Отправить комментарий</button>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { tasksStore } from '@/stores/TaskStore.ts'
import axios from 'axios'

const { tasks } = tasksStore()
const $route = useRoute()

const currentTask = tasks.find((task) => task.id === +$route.params.id)

const fetchComments = () => {
  axios.get(`${import.meta.env.VITE_API_URL}/tasks/${currentTask.id}`)
    .then((response) => {
      store.setCurrentTaskComments(response.data)
    })
}
if (currentTask) {
  fetchComments()
}
</script>

<style>
.page-wrapper {
  width: 100%;
  min-height: 100vh;
}

.about {
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  height: 300px;
  overflow-y: auto;
}

.comments {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
  border: 1px solid black;
  border-radius: 4px;
  padding: 5px;
}

.comment {
  display: flex;
  border: 1px solid grey;
  border-radius: 4px;
  padding: 5px 10px;
  width: 100%;
}
</style>
