  // import db from "../config/db.js";

  // export const getAllPrasarana = async () => {
  //   const [rows] = await db.query("SELECT * FROM prasarana");
  //   return rows;
  // };

  // export const createPrasarana = async (nama_barang, status, jumlah_total, jumlah_tersedia, aksi) => {
  //   const [result] = await db.query("INSERT INTO prasarana (nama_barang, status, jumlah_total, jumlah_tersedia, aksi) VALUES (?, ?, ?, ?, ?)", [nama_barang, status, jumlah_total, jumlah_tersedia, aksi]);
  //   return { id: result.insertId };
  // };

  // export const updatePrasarana = async (id, nama_barang, status, jumlah_total, jumlah_tersedia, aksi) => {
  //   const [result] = await db.query("UPDATE prasarana SET nama_barang = ?, status = ?, jumlah_total = ?, jumlah_tersedia = ?, aksi = ? WHERE id = ?", [nama_barang, status, jumlah_total, jumlah_tersedia, aksi, id]);
  //   return result.affectedRows;
  // };

  // export const deletePrasarana = async (id) => {
  //   const [result] = await db.query("DELETE FROM prasarana WHERE id = ?", [id]);
  //   return result.affectedRows;
  // };


  import db from "../config/db.js";

  // GET ALL
  export const getAllPrasarana = async () => {
    const [rows] = await db.query(
      "SELECT id, nama_barang, jumlah_total, jumlah_tersedia FROM prasarana"
    );
    return rows;
  };

  // GET BY ID
  export const getPrasaranaById = async (id) => {
    const [[row]] = await db.query(
      "SELECT id, nama_barang, jumlah_total, jumlah_tersedia FROM prasarana WHERE id = ?",
      [id]
    );
    return row;
  };

  // CREATE
  export const createPrasarana = async (nama_barang, jumlah_total) => {
    const [result] = await db.query(
      `INSERT INTO prasarana 
      (nama_barang, jumlah_total, jumlah_tersedia)
      VALUES (?, ?, ?)`,
      [nama_barang, jumlah_total, jumlah_total]
    );

    return {
      id: result.insertId,
      nama_barang,
      jumlah_total,
      jumlah_tersedia: jumlah_total
    };
  };

  // UPDATE
  export const updatePrasarana = async (id, nama_barang, jumlah_total, jumlah_tersedia) => {
    const [result] = await db.query(
      `UPDATE prasarana 
      SET nama_barang = ?, jumlah_total = ?, jumlah_tersedia = ?
      WHERE id = ?`,
      [nama_barang, jumlah_total, jumlah_tersedia, id]
    );

    return result.affectedRows;
  };

  // DELETE
  export const deletePrasarana = async (id) => {
    const [result] = await db.query(
      "DELETE FROM prasarana WHERE id = ?",
      [id]
    );

    return result.affectedRows;
  };

