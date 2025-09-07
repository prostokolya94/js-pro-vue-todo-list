import type { User } from '@/types/UserTypes'

export type Task = {
  id: number;
  name: string;
  description: string;
  rating: number;
  comments: Comment[];
}

export type Comment = {
  id: number;
  content: string;
  author: User;
  date: Date;
}