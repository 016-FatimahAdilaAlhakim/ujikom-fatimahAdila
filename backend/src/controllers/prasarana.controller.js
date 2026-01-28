import * as prasaranaService from "../services/prasarana.service.js";

export const getAllPrasarana = async (req, res) => {
  try {
    const data = await prasaranaService.getAllPrasarana();
    res.json({ msg: "Success", data });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};

export const createPrasarana = async (req, res) => {
  try {
    const { nama_barang, status, jumlah_total, jumlah_tersedia, aksi } = req.body;
    const data = await prasaranaService.createPrasarana(nama_barang, status, jumlah_total, jumlah_tersedia, aksi);
    res.status(201).json({ msg: "Created", data });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};

export const updatePrasarana = async (req, res) => {
  try {
    const { id } = req.params;
    const { nama_barang, status, jumlah_total, jumlah_tersedia, aksi } = req.body;
    const affectedRows = await prasaranaService.updatePrasarana(id, nama_barang, status, jumlah_total, jumlah_tersedia, aksi);
    if (!affectedRows) return res.status(404).json({ msg: "Not found" });
    res.json({ msg: "Updated", data: affectedRows });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};

export const deletePrasarana = async (req, res) => {
  try {
    const { id } = req.params;
    const affectedRows = await prasaranaService.deletePrasarana(id);
    if (!affectedRows) return res.status(404).json({ msg: "Not found" });
    res.json({ msg: "Deleted", data: affectedRows });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};
