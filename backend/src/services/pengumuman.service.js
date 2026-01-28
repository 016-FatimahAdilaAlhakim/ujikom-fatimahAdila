import db from "../config/db.js";

export const getAllPengumuman = async () => {
  const [rows] = await db.query("SELECT * FROM pengumuman");
  return rows;
};

export const createPengumuman = async (judul, isi) => {
  const [result] = await db.query(
    "INSERT INTO pengumuman (judul, isi) VALUES (?, ?)",
    [judul, isi]
  );
  return { id: result.insertId };
};

export const updatePengumuman = async (id, judul, isi) => {
  const [result] = await db.query(
    "UPDATE pengumuman SET judul = ?, isi = ? WHERE id = ?",
    [judul, isi, id]
  );
  return result.affectedRows;
};

export const deletePengumuman = async (id) => {
  const [result] = await db.query("DELETE FROM pengumuman WHERE id = ?", [id]);
  return result.affectedRows;
};
