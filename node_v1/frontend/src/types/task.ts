export interface Task{
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

export interface CreateTaskResponse {
  message: string;
  task: Task;
}

export interface UpdateTaskResponse {
  message: string;
  task: Task;
}

export interface DeleteTaskResponse {
  message: string;
  task: Task;
}