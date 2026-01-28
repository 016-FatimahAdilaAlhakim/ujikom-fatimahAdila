import db from "../config/db.js";

export const getAllUsers = async () => {
  const [rows] = await db.query("SELECT id, username, nama_lengkap, role FROM users");
  return rows;
};

export const createUser = async (username, nama_lengkap, role, password_hash) => {
  const [result] = await db.query(
    "INSERT INTO users (username, nama_lengkap, role, password_hash) VALUES (?, ?, ?, ?)",
    [username, nama_lengkap, role, password_hash]
  );
  return { id: result.insertId };
};

export const updateUser = async (id, username, nama_lengkap, role, password_hash) => {
  const [result] = await db.query(
    "UPDATE users SET username = ?, nama_lengkap = ?, role = ?, password_hash = ? WHERE id = ?",
    [username, nama_lengkap, role, password_hash, id]
  );
  return result.affectedRows;
};

export const deleteUser = async (id) => {
  const [result] = await db.query("DELETE FROM users WHERE id = ?", [id]);
  return result.affectedRows;
};
