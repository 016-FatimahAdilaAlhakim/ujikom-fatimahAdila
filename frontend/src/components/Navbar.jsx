import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user } = useAuth();

    return (
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 sticky top-0 z-10">
            <h2 className="text-xl font-semibold text-slate-800">
                Selamat Datang, <span className="text-blue-600">{user?.username || "Admin"}</span>
            </h2>
            <div className="flex items-center space-x-4">
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold border border-blue-200">
                    {user?.username?.[0]?.toUpperCase() || "A"}
                </div>
            </div>
        </header>
    );
}
