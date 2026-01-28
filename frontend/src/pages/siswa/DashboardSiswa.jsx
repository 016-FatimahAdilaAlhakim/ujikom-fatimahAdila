import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import api from "../../api/axios";
import { Clock, CheckCircle, XCircle } from "lucide-react";

export default function DashboardSiswa() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await api.get("/peminjaman/history");
        if (Array.isArray(res.data)) {
          setData(res.data);
        } else if (res.data && res.data.data) {
          setData(res.data.data);
        }
      } catch (error) {
        console.error("Failed to load history", error);
      }
    };
    loadData();
  }, []);

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Dashboard Siswa</h1>
        <p className="text-slate-500 mt-2">Riwayat dan status peminjaman barang</p>
      </div>

      <div className="grid gap-4">
        {data.length === 0 ? (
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

              <div className={`px-4 py-2 rounded-full flex items-center gap-2 border ${item.status === 'pending' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' :
                item.status === 'approved' ? 'bg-green-50 border-green-200 text-green-700' :
                  'bg-red-50 border-red-200 text-red-700'
                }`}>
                {item.status === 'pending' && <Clock size={16} />}
                {item.status === 'approved' && <CheckCircle size={16} />}
                {item.status === 'rejected' && <XCircle size={16} />}
                <span className="font-semibold text-sm capitalize">{item.status}</span>
              </div>
            </div>
          )))}
      </div>
    </Layout>
  );
}
