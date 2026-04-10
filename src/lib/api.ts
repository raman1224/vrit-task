// src/lib/api.ts
import { User, Post } from '@/types';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function fetchData<T>(url: string): Promise<T> {
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  const data = await response.json();
  return data as T;
}

export const api = {
  getUsers: () => fetchData<User[]>(`${BASE_URL}/users`),
  
  getUserPosts: (userId: number) => 
    fetchData<Post[]>(`${BASE_URL}/posts?userId=${userId}`),
};