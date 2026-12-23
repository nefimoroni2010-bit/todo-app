import type { CreateTodoData, Todo } from './types';

const API_URL = import.meta.env.VITE_API_URL;

async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Error de API: ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export function getTodos(): Promise<Todo[]> {
  return request<Todo[]>('/todos');
}

export function createTodo(data: CreateTodoData): Promise<Todo> {
  return request<Todo>('/todos', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function updateTodoStatus(
  id: number,
  realizada: boolean
): Promise<Todo> {
  return request<Todo>(`/todos/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ realizada }),
  });
}

export function deleteTodo(id: number): Promise<void> {
  return request<void>(`/todos/${id}`, {
    method: 'DELETE',
  });
}
