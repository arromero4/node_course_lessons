import type { Task } from '../types/task';

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (task: Task) => Promise<void>;
  onDeleteTask: (id: number) => Promise<void>;
}

export default function TaskList({
  tasks,
  onToggleTask,
  onDeleteTask,
  }: TaskListProps) {
    if(tasks.length === 0){
      return <p>No hay tareas aún. ¡Agrega una!</p>
    }

    return(
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {
          tasks.map((task) => (
            <li
              key={task.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px',
                border: '8px solid #ddd',
                borderRadius: '8px',
                marginBottom: '10px',
              }}
            >
                 <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggleTask(task)}
            />
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              {task.title}
            </span>
          </div>

          <button onClick={() => onDeleteTask(task.id)}>Eliminar</button>

            </li>
          ))
        }
      </ul>
    )
  }