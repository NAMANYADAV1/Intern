const express = require("express");

const protect = require(
  "../middleware/authMiddleware"
);

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require(
  "../controllers/taskController"
);

const router = express.Router();

/*
CREATE TASK
*/
router.post(
  "/",
  protect,
  createTask
);

/*
GET ALL TASKS
*/
router.get(
  "/",
  protect,
  getTasks
);

/*
GET SINGLE TASK
*/
router.get(
  "/:id",
  protect,
  getTaskById
);

/*
UPDATE TASK
*/
router.put(
  "/:id",
  protect,
  updateTask
);

/*
DELETE TASK
USER CAN DELETE OWN TASK
*/
router.delete(
  "/:id",
  protect,
  deleteTask
);

module.exports = router;