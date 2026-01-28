import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import api from "../../api/axios";
import { Clock, CheckCircle, XCircle, RotateCcw } from "lucide-react";

export default function RiwayatSiswa() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const res = await api.get("/peminjaman/history");
            // Ensure data is array
            if (Array.isArray(res.data)) {
                setData(res.data);
            } else if (res.data && res.data.data) {
                setData(res.data.data);
            }
        } catch (error) {
            console.error("Failed to load history", error);
        } finally {
            setLoading(false);
        }
    };

    const handleReturn = async (id) => {
        if (confirm("Apakah kamu sudah mengembalikan barang ini?")) {
            try {
                // Backend might need specific payload or just ID
                // Route: router.put("/return/:id", ... returnPeminjaman);
                await api.put(`/peminjaman/return/${id}`, { tanggal_kembali: new Date().toISOString().split('T')[0] });
                loadData();
                alert("Barang berhasil dikembalikan!");
            } catch (error) {
                console.error("Return failed", error);
                alert("Gagal mengembalikan barang");
            }
        }
    }

    return (
        <Layout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-800">Riwayat Peminjaman</h1>
                <p className="text-slate-500">Daftar barang yang pernah kamu pinjam</p>
            </div>

            <div className="grid gap-4">
                {loading ? (
                    <p className="text-slate-500">Loading data...</p>
                ) : data.length === 0 ? (
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center">
                        <p className="text-slate-500">Belum ada riwayat peminjaman.</p>
                    </div>
                ) : (
                    data.map((item) => (
                        <div key={item.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
                            <div>
                                <h3 className="text-lg font-bold text-slate-800">{item.prasarana?.nama_barang || "Barang"}</h3>
                                <div className="text-slate-500 text-sm mt-1">
                                    Pinjam: <span className="font-medium text-slate-700">{item.tanggal_pinjam}</span> •
                                    Kembali: <span className="font-medium text-slate-700">{item.tanggal_kembali}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className={`px-4 py-2 rounded-full flex items-center gap-2 border ${item.status === 'pending' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' :
                                    item.status === 'approved' ? 'bg-green-50 border-green-200 text-green-700' :
                                        item.status === 'returned' ? 'bg-blue-50 border-blue-200 text-blue-700' :
                                            'bg-red-50 border-red-200 text-red-700'
                                    }`}>
                                    {item.status === 'pending' && <Clock size={16} />}
                                    {item.status === 'approved' && <CheckCircle size={16} />}
                                    {item.status === 'returned' && <CheckCircle size={16} />}
                                    {item.status === 'rejected' && <XCircle size={16} />}
                                    <span className="font-semibold text-sm capitalize">{item.status}</span>
                                </div>

                                {/* Show Return Button if Approved and not yet returned (though logic might vary depending on backend 'returned' status) */}
                                {item.status === 'approved' && (
                                    <button
                                        onClick={() => handleReturn(item.id)}
                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-blue-200"
                                        title="Kembalikan Barang"
                                    >
                                        <RotateCcw size={20} />
                                    </button>
                                )}
                            </div>
                        </div>
                    )))}
            </div>
        </Layout>
    );
}
