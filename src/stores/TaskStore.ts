import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Comment, Task } from '@/types/TaskTypes'
import type { User } from '@/types/UserTypes'

const user : User = {
  id: 1,
  name: "Пользователь1",
  email: "user1@example.com",
  created_at: "2023-01-01T00:00:00Z",
}

const mockTasks: Task[] = [
  {
    id: 1,
    name: "Задача 1",
    description: "Описание задачи 1",
    rating: 4.5,
    comments: [
      { id: 1, content: "Хорошая задача!", author: user, date: new Date(Date.now())  },
    ],
  },
  {
    id: 2,
    name: "Задача 2",
    description: "Описание задачи 2",
    rating: 3.8,
    comments: [
      { id: 2, content: "Средняя задача", author: user, date: new Date(Date.now()) },
    ],
  },
  {
    id: 3,
    name: "Задача 3",
    description: "Описание задачи 3",
    rating: 4.9,
    comments: [
      { id: 3, content: "Отличная задача!", author: user, date: new Date(Date.now()) },
    ],
  },
  {
    id: 4,
    name: "Задача 4",
    description: "Описание задачи 4",
    rating: 4.0,
    comments: [
      { id: 4, content: "Хорошо составлено", author: user, date: new Date(Date.now())  },
    ],
  },
  {
    id: 5,
    name: "Задача 5",
    description: "Описание задачи 5",
    rating: 4.7,
    comments: [
      { id: 5, content: "Интересная задача", author: user, date: new Date(Date.now())  },
    ],
  },
  {
    id: 6,
    name: "Задача 6",
    description: "Описание задачи 6",
    rating: 3.5,
    comments: [
      { id: 6, content: "Можно лучше", author: user, date: new Date(Date.now())  },
    ],
  },
  {
    id: 7,
    name: "Задача 7",
    description: "Описание задачи 7",
    rating: 4.6,
    comments: [
      { id: 7, content: "Требует внимания", author: user, date: new Date(Date.now())  },
    ],
  },
  {
    id: 8,
    name: "Задача 8",
    description: "Описание задачи 8",
    rating: 4.2,
    comments: [
    ],
  },
  {
    id: 9,
    name: "Задача 9",
    description: "Описание задачи 9",
    rating: 4.9,
    comments: [
    ],
  },
  {
    id: 10,
    name: "Задача 10",
    description: "Описание задачи 10",
    rating: 4.1,
    comments: [
    ],
  },
  {
    id: 11,
    name: "Задача 11",
    description: "Описание задачи 11",
    rating: 4.8,
    comments: [
    ],
  },
  {
    id: 12,
    name: "Задача 12",
    description: "Описание задачи 12",
    rating: 3.9,
    comments: [
      { id: 12, content: "Можно улучшить", author: user, date: new Date(Date.now()) },
    ],
  },
  {
    id: 13,
    name: "Задача 13",
    description: "Описание задачи 13",
    rating: 4.4,
    comments: [
      { id: 13, content: "Хорошо выполнено", author: user, date: new Date(Date.now())  },
    ],
  },
  {
    id: 14,
    name: "Задача 14",
    description: "Описание задачи 14",
    rating: 4.0,
    comments: [
      { id: 14, content: "Без ошибок", author: user, date: new Date(Date.now()) },
    ],
  },
  {
    id: 15,
    name: "Задача 15",
    description: "Описание задачи 15",
    rating: 4.7,
    comments: [
    ],
  },
  {
    id: 16,
    name: "Задача 16",
    description: "Описание задачи 16",
    rating: 3.6,
    comments: [
    ],
  },
  {
    id: 17,
    name: "Задача 17",
    description: "Описание задачи 17",
    rating: 4.5,
    comments: [
    ],
  },
  {
    id: 18,
    name: "Задача 18",
    description: "Описание задачи 18",
    rating: 4.3,
    comments: [
    ],
  },
  {
    id: 19,
    name: "Задача 19",
    description: "Описание задачи 19",
    rating: 4.9,
    comments: [
    ],
  },
  {
    id: 20,
    name: "Задача 20",
    description: "Описание задачи 20",
    rating: 4.1,
    comments: [
      { id: 20, content: "Хорошо реализовано", author: user, date: new Date(Date.now()) },
    ],
  },
];

export const tasksStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>(mockTasks);
  const currentTaskComments = ref<Comment[]>([]);
  
  function setTasks(newTasks: Task[]) {
    tasks.value.slice(0)
    newTasks.forEach((el) => {
      tasks.value.push(el)
    })
  }

  function setCurrentTaskComments(newComments: Comment[]) {
    currentTaskComments.value.slice(0)
    newComments.forEach((el) => {
      currentTaskComments.value.push(el)
    })
  }

  return { tasks, setTasks, currentTaskComments, setCurrentTaskComments }
})
