import db from "../config/db.js";

export const createPeminjaman = async (siswa_id, prasarana_id, tanggal_pinjam) => {
  const [result] = await db.query(
    "INSERT INTO peminjaman (siswa_id, prasarana_id, tanggal_pinjam, status) VALUES (?, ?, ?, 'pending')",
    [siswa_id, prasarana_id, tanggal_pinjam]
  );
  return { id: result.insertId };
};

export const cancelPeminjaman = async (id, siswa_id) => {
  const [result] = await db.query(
    "UPDATE peminjaman SET status = 'cancelled' WHERE id = ? AND siswa_id = ?",
    [id, siswa_id]
  );
  return result.affectedRows;
};

export const approvePeminjaman = async (id) => {
  const [result] = await db.query(
    "UPDATE peminjaman SET status = 'approved' WHERE id = ?",
    [id]
  );
  return result.affectedRows;
};

export const returnPeminjaman = async (id, siswa_id) => {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    // 1. ambil data peminjaman
    const [[peminjaman]] = await conn.query(
      "SELECT prasarana_id, status FROM peminjaman WHERE id = ? AND siswa_id = ?",
      [id, siswa_id]
    );

    if (!peminjaman || peminjaman.status !== "approved") {
      await conn.rollback();
      return 0;
    }

    // 2. update status peminjaman + jam kembali
    const [result] = await conn.query(
      "UPDATE peminjaman SET status = 'returned', jam_kembali = NOW() WHERE id = ?",
      [id]
    );

    // 3. balikin stok prasarana
    await conn.query(
      "UPDATE prasarana SET jumlah_tersedia = jumlah_tersedia + 1 WHERE id = ?",
      [peminjaman.prasarana_id]
    );

    await conn.commit();
    return result.affectedRows;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
};


export const getHistory = async (siswa_id) => {
  const [rows] = await db.query(
    "SELECT p.id, pr.nama_barang AS prasarana, p.tanggal_pinjam, p.jam_kembali, p.status FROM peminjaman p JOIN prasarana pr ON p.prasarana_id = pr.id WHERE p.siswa_id = ?",
    [siswa_id]
  );
  return rows;
};

export const getAllHistory = async () => {
  const [rows] = await db.query(
    "SELECT p.id, u.nama_lengkap AS siswa, pr.nama_barang AS prasarana, p.tanggal_pinjam, p.jam_kembali, p.status FROM peminjaman p JOIN prasarana pr ON p.prasarana_id = pr.id JOIN users u ON p.siswa_id = u.id"
  );
  return rows;
};
