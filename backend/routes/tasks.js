const express = require('express');
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
  reorderTasks
} = require('../controllers/taskController');

const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // All task routes are protected

router.route('/')
  .get(getTasks)
  .post(createTask);

router.put('/reorder', reorderTasks);

router.route('/:id')
  .put(updateTask)
  .delete(deleteTask);

router.patch('/:id/status', updateTaskStatus);

module.exports = router;
