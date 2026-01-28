import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import api from "../../api/axios";
import { Megaphone } from "lucide-react";

export default function PengumumanSiswa() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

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

    return (
        <Layout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-800">Pengumuman</h1>
                <p className="text-slate-500">Informasi terbaru dari sekolah</p>
            </div>

            <div className="space-y-4">
                {loading ? (
                    <p className="text-slate-500">Loading pengumuman...</p>
                ) : items.map((item) => (
                    <div key={item.id} className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500 flex gap-4">
                        <div className="bg-blue-50 p-3 rounded-full h-fit text-blue-600">
                            <Megaphone size={24} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-800">{item.judul}</h3>
                            <p className="text-slate-600 mt-2 leading-relaxed whitespace-pre-wrap">{item.isi}</p>
                            <span className="text-xs text-slate-400 mt-3 block">
                                {new Date(item.created_at).toLocaleDateString()}
                            </span>
                        </div>
                    </div>
                ))}
                {items.length === 0 && !loading && (
                    <div className="p-8 text-center text-slate-500 bg-white rounded-xl border border-slate-200">
                        Belum ada pengumuman hari ini.
                    </div>
                )}
            </div>
        </Layout>
    );
}
