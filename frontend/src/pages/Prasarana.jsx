import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../api/axios";
import { Plus, Edit, Trash2, Search, X } from "lucide-react";

export default function Prasarana() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    nama_barang: "",
    status: "baik", // baik, rusak, hilang
    jumlah_total: 0,
    jumlah_tersedia: 0,
  });
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await api.get("/prasarana");
      const result = res.data.data || [];
      setItems(Array.isArray(result) ? result : []);
    } catch (error) {
      console.error("Failed to fetch prasarana", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await api.put(`/prasarana/${editId}`, formData);
      } else {
        await api.post("/prasarana", formData);
      }
      fetchItems();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error("Failed to save", error);
      alert("Gagal menyimpan data");
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Yakin ingin menghapus barang ini?")) {
      try {
        await api.delete(`/prasarana/${id}`);
        fetchItems();
      } catch (error) {
        console.error("Failed to delete", error);
      }
    }
  };

  const handleEdit = (item) => {
    setFormData({
      nama_barang: item.nama_barang,
      status: item.status,
      jumlah_total: item.jumlah_total,
      jumlah_tersedia: item.jumlah_tersedia,
    });
    setEditId(item.id);
    setIsEdit(true);
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      nama_barang: "",
      status: "baik",
      jumlah_total: 0,
      jumlah_tersedia: 0,
    });
    setIsEdit(false);
    setEditId(null);
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Manajemen Prasarana</h1>
          <p className="text-slate-500">Kelola data barang inventaris sekolah</p>
        </div>
        <button
          onClick={() => { resetForm(); setShowModal(true); }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20"
        >
          <Plus size={18} /> Tambah Barang
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="p-4 text-sm font-semibold text-slate-600">Nama Barang</th>
              <th className="p-4 text-sm font-semibold text-slate-600">Status</th>
              <th className="p-4 text-sm font-semibold text-slate-600">Total</th>
              <th className="p-4 text-sm font-semibold text-slate-600">Tersedia</th>
              <th className="p-4 text-sm font-semibold text-slate-600 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                <td className="p-4 font-medium text-slate-800">{item.nama_barang}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'baik' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                    {item.status}
                  </span>
                </td>
                <td className="p-4 text-slate-600">{item.jumlah_total}</td>
                <td className="p-4 text-slate-600">{item.jumlah_tersedia}</td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && !loading && (
              <tr>
                <td colSpan="5" className="p-8 text-center text-slate-500">
                  Tidak ada data prasarana.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Form */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-800">
                {isEdit ? "Edit Barang" : "Tambah Barang Baru"}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Barang</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.nama_barang}
                  onChange={(e) => setFormData({ ...formData, nama_barang: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Jumlah Total</label>
                  <input
                    type="number"
                    required
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.jumlah_total}
                    onChange={(e) => setFormData({ ...formData, jumlah_total: parseInt(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Jumlah Tersedia</label>
                  <input
                    type="number"
                    required
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.jumlah_tersedia}
                    onChange={(e) => setFormData({ ...formData, jumlah_tersedia: parseInt(e.target.value) })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                <select
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="baik">Baik</option>
                  <option value="rusak">Rusak</option>
                  <option value="hilang">Hilang</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-lg shadow-blue-600/20"
                >
                  {isEdit ? "Simpan Perubahan" : "Simpan Barang"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
