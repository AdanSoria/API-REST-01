const { Router } = require("express");

const controller = require("../controllers/task.controller");

const router = Router();

router.get("/", controller.findAll);
router.get("/:id", controller.getTask);
router.post("/", controller.addTask);
router.delete("/:id",controller.removeTask);
router.put("/:title",controller.updateTaskTitle)
router.patch("/:id/complete",controller.completeTask)

module.exports = router;