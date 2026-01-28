import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Box, ClipboardList, LogOut, History, PlusCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const location = useLocation();
  const { logout, user } = useAuth();

  const isActive = (path) => location.pathname === path;

  let links = [];

  if (user?.role === "admin") {
    links = [
      { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
      { name: "Prasarana", path: "/prasarana", icon: Box },
      { name: "Peminjaman", path: "/peminjaman", icon: ClipboardList },
      { name: "Pengumuman", path: "/pengumuman", icon: History }, // Using History icon for now as placeholder or change to Bell
    ];
  } else if (user?.role === "siswa") {
    links = [
      { name: "Dashboard", path: "/siswa/dashboard", icon: LayoutDashboard },
      { name: "Pinjam Barang", path: "/siswa/peminjaman", icon: PlusCircle },
      { name: "Pengumuman", path: "/siswa/pengumuman", icon: ClipboardList },
      { name: "Riwayat", path: "/siswa/riwayat", icon: History },
    ];
  }

  return (
    <div className="h-screen w-64 bg-slate-900 text-white flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
        </h1>
        <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
          {user?.role || "Guest"}
        </span>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive(link.path)
              ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
              : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
          >
            <link.icon size={20} />
            <span className="font-medium">{link.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button
          onClick={logout}
          className="flex items-center space-x-3 px-4 py-3 w-full text-slate-400 hover:bg-red-500/10 hover:text-red-500 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}
