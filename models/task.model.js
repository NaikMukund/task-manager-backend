const db = require("../config/db");

exports.getTasksByUser = (userId, callback) => {
  const sql = "SELECT * FROM tasks WHERE user_id = ?";
  db.query(sql, [userId], callback);
};

exports.createTask = (task, callback) => {
  const sql = `
    INSERT INTO tasks 
    (user_id, title, description, priority, due_date) 
    VALUES (?, ?, ?, ?, ?)
  `;
  db.query(
    sql,
    [
      task.user_id,
      task.title,
      task.description,
      task.priority,
      task.due_date,
    ],
    callback
  );
};

exports.updateTask = (task, callback) => {
  const sql = `
    UPDATE tasks 
    SET title=?, description=?, status=?, priority=?, due_date=? 
    WHERE id=? AND user_id=?
  `;
  db.query(
    sql,
    [
      task.title,
      task.description,
      task.status,
      task.priority,
      task.due_date,
      task.id,
      task.user_id,
    ],
    callback
  );
};

exports.deleteTask = (id, userId, callback) => {
  const sql = "DELETE FROM tasks WHERE id=? AND user_id=?";
  db.query(sql, [id, userId], callback);
};
