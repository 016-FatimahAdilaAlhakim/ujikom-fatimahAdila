import * as pengumumanService from "../services/pengumuman.service.js";

export const getAllPengumuman = async (req, res) => {
  try {
    const data = await pengumumanService.getAllPengumuman();
    res.json({ msg: "Pengumuman", data });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};

export const createPengumuman = async (req, res) => {
  try {
    const { judul, isi } = req.body;
    const data = await pengumumanService.createPengumuman(judul, isi);
    res.status(201).json({ msg: "Pengumuman dibuat", data });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};

export const updatePengumuman = async (req, res) => {
  try {
    const { id } = req.params;
    const { judul, isi } = req.body;
    const affectedRows = await pengumumanService.updatePengumuman(id, judul, isi);
    if (!affectedRows) return res.status(404).json({ msg: "Pengumuman tidak ditemukan" });
    res.json({ msg: "Pengumuman diupdate", data: affectedRows });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};

export const deletePengumuman = async (req, res) => {
  try {
    const { id } = req.params;
    const affectedRows = await pengumumanService.deletePengumuman(id);
    if (!affectedRows) return res.status(404).json({ msg: "Pengumuman tidak ditemukan" });
    res.json({ msg: "Pengumuman dihapus", data: affectedRows });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};
