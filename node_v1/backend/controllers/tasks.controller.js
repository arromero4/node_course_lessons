const {
  getAllTasks,
  findTaskById,
  addTask,
  deleteTask,
  updateTask,
} = require("../data/tasks.data");

function getTasks(req, res, next) {
  try {
    return res.status(200).json(getAllTasks());
  } catch (error) {
    next(error);
  }
}

function getTaskById(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      res.status(400);
      throw new Error("ID inválido");
    }

    const task = findTaskById(id);

    if (!task) {
      res.status(404);
      throw new Error("Tarea no encontrada");
    }

    return res.status(200).json(task);
  } catch (error) {
    next(error);
  }
}

function createTask(req, res, next) {
  try {
    const { title } = req.body;

    if (typeof title !== "string" || title.trim() === "") {
      res.status(400);
      throw new Error("El campo 'title' es obligatorio y no puede estar vacío");
    }

    const newTask = addTask(title.trim());

    return res.status(201).json({
      message: "Tarea creada exitosamente",
      task: newTask,
    });
  } catch (error) {
    next(error);
  }
}

function patchTask(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      res.status(400);
      throw new Error("ID inválido");
    }

    const hasTitle = Object.prototype.hasOwnProperty.call(req.body, "title");
    const hasCompleted = Object.prototype.hasOwnProperty.call(req.body, "completed");

    if (!hasTitle && !hasCompleted) {
      res.status(400);
      throw new Error("Debes enviar al menos 'title' o 'completed'");
    }

    if (hasTitle) {
      if (typeof req.body.title !== "string" || req.body.title.trim() === "") {
        res.status(400);
        throw new Error("Si envías 'title', debe ser string y no estar vacío");
      }

      req.body.title = req.body.title.trim();
    }

    if (hasCompleted && typeof req.body.completed !== "boolean") {
      res.status(400);
      throw new Error("Si envías 'completed', debe ser boolean");
    }

    const updatedTask = updateTask(id, req.body);

    if (!updatedTask) {
      res.status(404);
      throw new Error("Tarea no encontrada");
    }

    return res.status(200).json({
      message: "Tarea actualizada exitosamente",
      task: updatedTask,
    });
  } catch (error) {
    next(error);
  }
}

function removeTask(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      res.status(400);
      throw new Error("ID inválido");
    }

    const deletedTask = deleteTask(id);

    if (!deletedTask) {
      res.status(404);
      throw new Error("Tarea no encontrada");
    }

    return res.status(200).json({
      message: "Tarea eliminada correctamente",
      task: deletedTask,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  patchTask,
  removeTask,
};