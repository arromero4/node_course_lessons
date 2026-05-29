const http = require('http');
const {
  getAllTasks,
  findTaskById,
  addTask,
  deleteTask,
  updateTask,
} = require("./tasks");
const { sendJson, parseRequestBody } = require("./utils");

const PORT = 3000;

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

    // Ruta: GET /tasks - Obtener todas las tareas

    if(method === 'GET' && url === '/tasks') {
      return sendJson(res, 200, getAllTasks());
    }

if (method === "GET" && url.startsWith("/tasks/")) {
    const id = Number(url.split("/")[2]);

    if (Number.isNaN(id)) {
      return sendJson(res, 400, { error: "ID inválido" });
    }

    const task = findTaskById(id);

    if (!task) {
      return sendJson(res, 404, { error: "Tarea no encontrada" });
    }

    return sendJson(res, 200, task);
  }    

    // Ruta: POST /tasks - Agregar una nueva tarea
    if(method === 'POST' && url === '/tasks') {
      try{
        const body = await parseRequestBody(req);

        if (typeof body.title !== "string" || body.title.trim() === "") {
        return sendJson(res, 400, {
          error: "El campo 'title' es obligatorio y no puede estar vacío",
        });
      }

        const newTask = addTask(body.title.trim());

        return sendJson(res, 201, {
          message: "Tarea creada exitosamente",
          task: newTask
        })
      }catch(error){
        return sendJson(res, 400, {
          error: error.message,
        })
      }
    }

    // Ruta: PATCH /tasks/:id
    if(method === 'PATCH' && url.startsWith('/tasks/')) {
      try{
        const id = Number(url.split('/')[2]);

        if(Number.isNaN(id)){
          return sendJson(res, 400,{
            error: "ID inválido",
          })
        }

        const body = await parseRequestBody(req);
         const hasTitle = Object.prototype.hasOwnProperty.call(body, "title");
      const hasCompleted = Object.prototype.hasOwnProperty.call(body, "completed");

       if (!hasTitle && !hasCompleted) {
        return sendJson(res, 400, {
          error: "Debes enviar al menos 'title' o 'completed'",
        });
      }

       if (hasTitle) {
        if (typeof body.title !== "string" || body.title.trim() === "") {
          return sendJson(res, 400, {
            error: "Si envías 'title', debe ser string y no estar vacío",
          });
        }

        body.title = body.title.trim();
      }

      if (hasCompleted && typeof body.completed !== "boolean") {
        return sendJson(res, 400, {
          error: "Si envías 'completed', debe ser boolean",
        });
      }
      
      const updatedTask = updateTask(id, body);
        
      if(!updatedTask){
          return sendJson(res, 404, {
            error: "Tarea no encontrada",
          })
        }

        return sendJson(res, 200, {
          message: "Tarea actualizada exitosamente",
          task: updatedTask
        })
      }catch(error){
        return sendJson(res, 400, {
          error: error.message,
        })
        }
      }

      if (method === "DELETE" && url.startsWith("/tasks/")) {
    const id = Number(url.split("/")[2]);

    if (Number.isNaN(id)) {
      return sendJson(res, 400, { error: "ID inválido" });
    }

    const deletedTask = deleteTask(id);

    if (!deletedTask) {
      return sendJson(res, 404, { error: "Tarea no encontrada" });
    }

    return sendJson(res, 200, {
      message: "Tarea eliminada correctamente",
      task: deletedTask,
    });
  }

      // Si no coincide ninguna ruta
      return sendJson(res, 404, {
        error: "Ruta no encontrada",
      })
})

server.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
})