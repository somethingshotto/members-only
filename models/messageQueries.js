const pool = require("../config/database");

async function createMessage({ title, text, userId }) {
  const { rows } = await pool.query(
    `INSERT INTO messages (title, text, user_id)
     VALUES ($1, $2, $3) RETURNING *`,
    [title, text, userId]
  );
  return rows[0];
}

async function getAllMessages() {
  const { rows } = await pool.query(
    `SELECT messages.*, users.first_name, users.last_name
    FROM messages
    JOIN users ON messages.user_id = users.id
    ORDER BY messages.timestamp DESC`
  );
  return rows;
}

async function deleteMessage(id) {
  await pool.query("DELETE FROM messages WHERE id = $1", [id]);
}

module.exports = { createMessage, getAllMessages, deleteMessage };