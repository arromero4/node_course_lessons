import type {
  Task,
  CreateTaskResponse,
  UpdateTaskResponse,
  DeleteTaskResponse,
} from '../types/task';

const API_URL = import.meta.env.VITE_API_URL

if(!API_URL){
  throw new Error("Falta definir VITE_API_URL en el archivo .env");

}

export async function getTasks(): Promise<Task[]>{
  const response =await fetch(`${API_URL}/tasks`);

  if(!response.ok){
    throw new Error('Error al obtener las tareas');
  }

  return response.json();
}

export async function createTask(title: string): Promise<CreateTaskResponse>{
  const response = await fetch(`${API_URL}/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title }),
  })

  if(!response.ok){
    const errorData = await response.json();
    throw new Error(errorData.error || 'Error al crear la tarea');
  }

  return response.json();
}

export async function updateTask(
  id: number, 
  updates: Partial<Pick<Task, "title" | "completed">>
): Promise<UpdateTaskResponse>{
  const response = await fetch(`${API_URL}/tasks/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates),
  })

  if(!response.ok){
    const errorData = await response.json();
    throw new Error(errorData.error || 'Error al actualizar la tarea');
  }

  return response.json();
}

export async function deleteTask(id: number): Promise<DeleteTaskResponse>{
  const response = await fetch(`${API_URL}/tasks/${id}`, {
    method: 'DELETE',
  })

  if(!response.ok){
    const errorData = await response.json();
    throw new Error(errorData.error || 'Error al eliminar la tarea');
  }
  return response.json();
}