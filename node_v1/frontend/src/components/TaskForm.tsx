import { useState, type SubmitEvent } from 'react';

interface TaskFormProps {
  onAddTask: (title: string) => Promise<void>;
}

export default function TaskForm({ onAddTask } : TaskFormProps) {
  const [title, setTitle] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>){
    event.preventDefault();

    const trimmedTitle = title.trim();

    if(!trimmedTitle){
      return;
    }

    try{
      setIsSubmitting(true);
      await onAddTask(trimmedTitle);
      setTitle("");
    } finally {
      setIsSubmitting(false);
    }
  }

  return(
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <input 
          type="text"
          placeholder="Nueva tarea"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style ={{ flex: 1, padding: '8px' }}
        />

        <button 
          type="submit" 
          disabled={isSubmitting}
          style={{ padding: '8px 16px' }}>
            { isSubmitting ? 'Agregando...' : 'Agregar' }
        </button>
    </form>
  )
}