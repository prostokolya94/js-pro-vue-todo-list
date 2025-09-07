<script setup lang="ts">
import type { Task } from '@/types/TaskTypes'

const props = defineProps({
  task: {
    type: Object as () => Task,
    required: true
  }
})

</script>

<template>
  <div class="card">
    <h4>{{ props.task.name }}</h4>
    <p>{{ props.task.description }}</p>
    <span>{{ props.task.rating }} / 5</span>
    <RouterLink :to="`/task/${props.task.id}`">go to task</RouterLink>
  </div>
</template>

<style scoped>
.card {
  width: 600px;
  height: 120px;
  border: 1px solid black;
  border-radius: 5px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  align-items: start;
  justify-content: center;
  gap: 5px;

  & > h4 {
    margin: 0;
  }

  & > span {
    color: #36805a;
  }
}
</style>