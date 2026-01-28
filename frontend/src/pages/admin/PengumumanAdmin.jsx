import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import api from "../../api/axios";
import { Plus, Edit, Trash2, X } from "lucide-react";

export default function PengumumanAdmin() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        judul: "",
        isi: "",
    });
    const [isEdit, setIsEdit] = useState(false);
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const res = await api.get("/pengumuman");
            const result = res.data.data || [];
            setItems(Array.isArray(result) ? result : []);
        } catch (error) {
            console.error("Failed to fetch pengumuman", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEdit) {
                await api.put(`/pengumuman/${editId}`, formData);
            } else {
                await api.post("/pengumuman", formData);
            }
            fetchItems();
            setShowModal(false);
            resetForm();
        } catch (error) {
            console.error("Failed to save", error);
            alert("Gagal menyimpan pengumuman");
        }
    };

    const handleDelete = async (id) => {
        if (confirm("Yakin ingin menghapus pengumuman ini?")) {
            try {
                await api.delete(`/pengumuman/${id}`);
                fetchItems();
            } catch (error) {
                console.error("Failed to delete", error);
            }
        }
    };

    const handleEdit = (item) => {
        setFormData({
            judul: item.judul,
            isi: item.isi,
        });
        setEditId(item.id);
        setIsEdit(true);
        setShowModal(true);
    };

    const resetForm = () => {
        setFormData({
            judul: "",
            isi: "",
        });
        setIsEdit(false);
        setEditId(null);
    };

    return (
        <Layout>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Manajemen Pengumuman</h1>
                    <p className="text-slate-500">Buat pengumuman untuk siswa</p>
                </div>
                <button
                    onClick={() => { resetForm(); setShowModal(true); }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20"
                >
                    <Plus size={18} /> Buat Pengumuman
                </button>
            </div>

            <div className="grid gap-4">
                {items.map((item) => (
                    <div key={item.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-lg font-bold text-slate-800">{item.judul}</h3>
                                <p className="text-slate-600 mt-2 whitespace-pre-wrap">{item.isi}</p>
                                <span className="text-xs text-slate-400 mt-4 block">
                                    Dibuat pada: {new Date(item.created_at).toLocaleDateString()}
                                </span>
                            </div>
                            <div className="flex gap-2">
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
                        </div>
                    </div>
                ))}
                {items.length === 0 && !loading && (
                    <div className="p-8 text-center text-slate-500 bg-white rounded-xl border border-slate-200">
                        Belum ada pengumuman.
                    </div>
                )}
            </div>

            {/* Modal Form */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-slate-800">
                                {isEdit ? "Edit Pengumuman" : "Buat Pengumuman Baru"}
                            </h3>
                            <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Judul</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={formData.judul}
                                    onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Isi Pengumuman</label>
                                <textarea
                                    required
                                    rows={5}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                                    value={formData.isi}
                                    onChange={(e) => setFormData({ ...formData, isi: e.target.value })}
                                />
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
                                    {isEdit ? "Simpan Perubahan" : "Publikasikan"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </Layout>
    );
}
