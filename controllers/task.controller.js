const Task = require("../models/task.model");

exports.getTasks = (req, res) => {
  Task.getTasksByUser(req.user.id, (err, tasks) => {
    if (err) return res.status(500).json(err);
    res.json(tasks);
  });
};

exports.createTask = (req, res) => {
  Task.createTask(
    { ...req.body, user_id: req.user.id },
    (err) => {
      if (err) return res.status(500).json(err);
      res.status(201).json({ message: "Task created" });
    }
  );
};

exports.updateTask = (req, res) => {
  Task.updateTask(
    { ...req.body, id: req.params.id, user_id: req.user.id },
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Task updated" });
    }
  );
};

exports.deleteTask = (req, res) => {
  Task.deleteTask(req.params.id, req.user.id, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Task deleted" });
  });
};
