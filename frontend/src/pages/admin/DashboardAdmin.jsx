import Layout from "../../components/Layout";
import { Box, Users, Activity } from "lucide-react";

export default function DashboardAdmin() {
  const stats = [
    { title: "Total Barang", value: "12", icon: Box, color: "bg-blue-500" },
    { title: "Peminjaman Aktif", value: "5", icon: Activity, color: "bg-green-500" },
    { title: "Total Pengguna", value: "30", icon: Users, color: "bg-purple-500" },
  ];

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 mt-2">Overview of inventory system</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-500 text-sm font-medium">{stat.title}</p>
                <h3 className="text-3xl font-bold text-slate-800 mt-2">{stat.value}</h3>
              </div>
              <div className={`${stat.color} p-4 rounded-lg text-white shadow-lg opacity-90`}>
                <stat.icon size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
