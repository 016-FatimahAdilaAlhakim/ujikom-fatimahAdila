import * as peminjamanService from "../services/peminjaman.service.js";

export const createPeminjaman = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { prasarana_id, tanggal_pinjam } = req.body;
    const data = await peminjamanService.createPeminjaman(user_id, prasarana_id, tanggal_pinjam);
    res.status(201).json({ msg: "Peminjaman diajukan", data });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};

export const cancelPeminjaman = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { id } = req.params;
    const affectedRows = await peminjamanService.cancelPeminjaman(id, user_id);
    if (!affectedRows) return res.status(404).json({ msg: "Peminjaman tidak ditemukan / sudah diproses" });
    res.json({ msg: "Peminjaman dibatalkan", data: affectedRows });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};

export const approvePeminjaman = async (req, res) => {
  try {
    const { id } = req.params;
    const affectedRows = await peminjamanService.approvePeminjaman(id);
    if (!affectedRows) return res.status(404).json({ msg: "Peminjaman tidak ditemukan" });
    res.json({ msg: "Peminjaman disetujui", data: affectedRows });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};

export const returnPeminjaman = async (req, res) => {
  try {
    const siswa_id = req.user.id;
    const { id } = req.params;

    const affectedRows = await peminjamanService.returnPeminjaman(id, siswa_id);

    if (!affectedRows) {
      return res.status(400).json({
        msg: "Tidak bisa mengembalikan (belum di-approve / bukan pemilik)"
      });
    }

    res.json({ msg: "Berhasil dikembalikan" });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};


export const getHistoryUser = async (req, res) => {
  try {
    const siswa_id = req.user.id;
    const data = await peminjamanService.getHistory(siswa_id);
    res.json({ msg: "History user", data });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};

export const getAllHistory = async (req, res) => {
  try {
    const data = await peminjamanService.getAllHistory();
    res.json({ msg: "Semua history peminjaman", data });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};
