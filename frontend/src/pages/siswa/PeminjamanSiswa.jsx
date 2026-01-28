import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import api from "../../api/axios";
import { Search, Calendar, Package } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PeminjamanSiswa() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [formData, setFormData] = useState({
        tanggal_pinjam: "",
        tanggal_kembali: "",
    });
    const navigate = useNavigate();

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

    const handlePinjam = (item) => {
        setSelectedItem(item);
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Prepare payload matching backend expectation
            // Backend: { id_prasarana, tanggal_pinjam, tanggal_kembali }
            // User ID is taken from token in backend
            await api.post("/peminjaman", {
                id_prasarana: selectedItem.id,
                tanggal_pinjam: formData.tanggal_pinjam,
                tanggal_kembali: formData.tanggal_kembali
            });
            alert("Permintaan peminjaman berhasil dikirim!");
            setShowModal(false);
            setSelectedItem(null);
            setFormData({ tanggal_pinjam: "", tanggal_kembali: "" });
            navigate("/siswa/dashboard"); // Redirect to dashboard/history
        } catch (error) {
            console.error("Failed to request loan", error);
            alert(error.response?.data?.message || "Gagal mengajukan peminjaman");
        }
    };

    return (
        <Layout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-800">Pinjam Barang</h1>
                <p className="text-slate-500">Pilih barang yang ingin kamu pinjam</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    <p className="text-slate-500">Loading barang...</p>
                ) : items.map((item) => (
                    <div key={item.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow flex flex-col justify-between">
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                                    <Package size={24} />
                                </div>
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'baik' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {item.status}
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 mb-1">{item.nama_barang}</h3>
                            <p className="text-slate-500 text-sm">Tersedia: {item.jumlah_tersedia} / {item.jumlah_total}</p>
                        </div>

                        <button
                            onClick={() => handlePinjam(item)}
                            disabled={item.jumlah_tersedia === 0 || item.status !== 'baik'}
                            className="mt-6 w-full py-2 rounded-lg font-medium transition-colors bg-blue-600 hover:bg-blue-700 text-white disabled:bg-slate-300 disabled:cursor-not-allowed"
                        >
                            {item.jumlah_tersedia === 0 ? "Habis" : "Pinjam Sekarang"}
                        </button>
                    </div>
                ))}
            </div>

            {showModal && selectedItem && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
                        <h3 className="text-xl font-bold text-slate-800 mb-4">
                            Pinjam {selectedItem.nama_barang}
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Pinjam</label>
                                <input
                                    type="date"
                                    required
                                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={formData.tanggal_pinjam}
                                    onChange={(e) => setFormData({ ...formData, tanggal_pinjam: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Kembali</label>
                                <input
                                    type="date"
                                    required
                                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={formData.tanggal_kembali}
                                    onChange={(e) => setFormData({ ...formData, tanggal_kembali: e.target.value })}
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
                                    Ajukan Peminjaman
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </Layout>
    );
}
