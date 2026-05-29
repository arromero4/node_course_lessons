import { useEffect, useState } from "react";
import TaskForm  from "./components/TaskForm.tsx";
import TaskList  from "./components/TaskList.tsx";
import { getTasks, createTask, updateTask, deleteTask } from "./services/tasksApi";
import type { Task } from "./types/task";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadTasks() {
    try {
      setLoading(true);
      setError(null);

      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Ocurrió un error al cargar las tareas");
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleAddTask(title: string) {
    try {
      setError(null);
      const response = await createTask(title);
      setTasks((prevTasks) => [...prevTasks, response.task]);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("No se pudo crear la tarea");
      }
    }
  }

  async function handleToggleTask(task: Task) {
    try {
      setError(null);

      const response = await updateTask(task.id, {
        completed: !task.completed,
      });

      setTasks((prevTasks) =>
        prevTasks.map((currentTask) =>
          currentTask.id === task.id ? response.task : currentTask
        )
      );
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("No se pudo actualizar la tarea");
      }
    }
  }

  async function handleDeleteTask(id: number) {
    try {
      setError(null);
      await deleteTask(id);

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task.id !== id)
      );
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("No se pudo eliminar la tarea");
      }
    }
  }

  return (
    <main style={{ maxWidth: "700px", margin: "40px auto", padding: "0 16px" }}>
      <h1>Mini API de Tareas</h1>

      <TaskForm onAddTask={handleAddTask} />

      {loading && <p>Cargando tareas...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {!loading && !error && (
        <TaskList
          tasks={tasks}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
        />
      )}
    </main>
  );
}