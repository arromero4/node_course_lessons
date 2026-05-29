// Este arreglo funciona como nuestra "base de datos" en memoria

const tasks = [
  {
    id: 1,
    title: "Aprender Node.js",
    completed: false
  },
  {
    id: 2,
    title: "Construir mini API",
    completed: true
  },
  {
    id: 3,
    title: "Probar endpoints con Postman",
    completed: false
  }
]

// Obtener todas las tareas
function getAllTasks(){
  return tasks
}

// Buscar una tarea por id
function findTaskById(id) {
  return tasks.find((task) => task.id === id);
}


//Agregar una nueva tarea
function addTask(title){
  const newTask = {
    id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
    title,
    description: "",
    completed: false
  }

  tasks.push(newTask)
  return newTask
}

// Eliminar una tarea por id
function deleteTask(id) {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return null;
  }

  const deletedTask = tasks.splice(index, 1)[0];
  return deletedTask;
}


// Actualizar una tarea
function updateTask(id, updates){
  const task = findTaskById(id)

  if(!task){
    return null
  }

  // Solo actualizamos los campos permitidos
  if(typeof updates.title === "string"){
    task.title = updates.title
  }



  if(typeof updates.completed === "boolean"){
    task.completed = updates.completed
  }

  return task

}

module.exports = {
  getAllTasks,
  findTaskById,
  addTask,
  deleteTask,
  updateTask

}