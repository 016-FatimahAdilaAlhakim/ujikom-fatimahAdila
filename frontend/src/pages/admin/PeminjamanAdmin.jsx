import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import api from "../../api/axios";
import { CheckCircle, XCircle, Clock, Search } from "lucide-react";

export default function PeminjamanAdmin() {
    const [requests, setRequests] = useState([]);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("requests"); // requests | history

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await api.get("/peminjaman/history/all");

            const allData = res.data.data || [];
            if (Array.isArray(allData)) {
                const pending = allData.filter(item => item.status === 'pending');
                const completed = allData.filter(item => item.status !== 'pending');

                setRequests(pending);
                setHistory(completed);
            } else {
                setRequests([]);
                setHistory([]);
            }
        } catch (error) {
            console.error("Failed to fetch peminjaman", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (id, status) => {
        try {
            await api.put(`/peminjaman/approve/${id}`, { status });
            fetchData(); // Refresh data
        } catch (error) {
            console.error("Failed to update status", error);
            alert("Gagal mengupdate status peminjaman");
        }
    };

    return (
        <Layout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-800">Manajemen Peminjaman</h1>
                <p className="text-slate-500">Persetujuan dan riwayat peminjaman barang</p>
            </div>

            <div className="flex gap-4 mb-6 border-b border-slate-200">
                <button
                    onClick={() => setActiveTab("requests")}
                    className={`pb-3 px-4 text-sm font-medium transition-colors border-b-2 ${activeTab === "requests"
                        ? "border-blue-600 text-blue-600"
                        : "border-transparent text-slate-500 hover:text-slate-700"
                        }`}
                >
                    Permintaan Baru
                    {requests.length > 0 && (
                        <span className="ml-2 bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs">
                            {requests.length}
                        </span>
                    )}
                </button>
                <button
                    onClick={() => setActiveTab("history")}
                    className={`pb-3 px-4 text-sm font-medium transition-colors border-b-2 ${activeTab === "history"
                        ? "border-blue-600 text-blue-600"
                        : "border-transparent text-slate-500 hover:text-slate-700"
                        }`}
                >
                    Riwayat Peminjaman
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-slate-500">Loading data...</div>
                ) : (
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="p-4 text-sm font-semibold text-slate-600">Peminjam</th>
                                <th className="p-4 text-sm font-semibold text-slate-600">Barang</th>
                                <th className="p-4 text-sm font-semibold text-slate-600">Tanggal Pinjam</th>
                                <th className="p-4 text-sm font-semibold text-slate-600">Tanggal Kembali</th>
                                <th className="p-4 text-sm font-semibold text-slate-600">Status</th>
                                {activeTab === "requests" && (
                                    <th className="p-4 text-sm font-semibold text-slate-600 text-right">Aksi</th>
                                )}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {(activeTab === "requests" ? requests : history).map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="p-4 text-slate-800 font-semibold">{item.user?.username || `Siswa ID: ${item.id_user}`}</td>
                                    <td className="p-4 text-slate-600">{item.prasarana?.nama_barang || "Barang Tidak Diketahui"}</td>
                                    <td className="p-4 text-slate-600">{item.tanggal_pinjam}</td>
                                    <td className="p-4 text-slate-600">{item.tanggal_kembali}</td>
                                    <td className="p-4">
                                        <span
                                            className={`px-2 py-1 rounded-full text-xs font-semibold flex w-fit items-center gap-1 ${item.status === "pending"
                                                ? "bg-yellow-100 text-yellow-700"
                                                : item.status === "approved"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {item.status === 'pending' && <Clock size={12} />}
                                            {item.status === 'approved' && <CheckCircle size={12} />}
                                            {item.status === 'rejected' && <XCircle size={12} />}
                                            {item.status}
                                        </span>
                                    </td>
                                    {activeTab === "requests" && (
                                        <td className="p-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => handleAction(item.id, 'approved')}
                                                    className="bg-green-100 text-green-700 p-2 rounded-lg hover:bg-green-200 transition-colors"
                                                    title="Setujui"
                                                >
                                                    <CheckCircle size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleAction(item.id, 'rejected')}
                                                    className="bg-red-100 text-red-700 p-2 rounded-lg hover:bg-red-200 transition-colors"
                                                    title="Tolak"
                                                >
                                                    <XCircle size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))}
                            {(activeTab === "requests" ? requests : history).length === 0 && (
                                <tr>
                                    <td colSpan={activeTab === "requests" ? 6 : 5} className="p-8 text-center text-slate-500">
                                        Tidak ada data peminjaman.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>
        </Layout>
    );
}
