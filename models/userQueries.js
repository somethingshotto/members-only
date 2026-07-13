const pool = require("../config/database");

async function createUser({ firstName, lastName, username, hashedPassword }) {
  const { rows } = await pool.query(
    `INSERT INTO users (first_name, last_name, username, password)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [firstName, lastName, username, hashedPassword]
  );
  return rows[0];
}

async function findUserByUsername(username) {
  const { rows } = await pool.query(
    "SELECT * FROM users WHERE username = $1",
    [username]
  );
  return rows[0];
}

async function findUserById(id) {
  const { rows } = await pool.query(
    "SELECT * FROM users WHERE id = $1",
    [id]
  );
  return rows[0];
}


async function updateMembershipStatus(userId) {
  const { rows } = await pool.query(
    "UPDATE users SET membership_status = TRUE WHERE id = $1 RETURNING *",
    [userId]
  );
  return rows[0];
}

async function updateAdminStatus(userId) {
  const { rows } = await pool.query(
    "UPDATE users SET is_admin = TRUE WHERE id = $1 RETURNING *",
    [userId]
  );
  return rows[0];
}


module.exports = { 
  createUser,
  findUserByUsername,
  findUserById,
  updateMembershipStatus,
  updateAdminStatus,};