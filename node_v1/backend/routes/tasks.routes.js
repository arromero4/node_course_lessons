const express = require("express");
const {
  getTasks,
  getTaskById,
  createTask,
  patchTask,
  removeTask,
} = require("../controllers/tasks.controller");

const router  = express.Router();
// GET /tasks
router.get('/', getTasks)

// GET /tasks/:id
router.get('/:id', getTaskById)

// POST /tasks
router.post('/', createTask)

// PATCH /tasks/:id
router.patch('/:id', patchTask)

// DELETE /tasks/:id
router.delete('/:id', removeTask)

  module.exports = router;