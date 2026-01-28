import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";

import Login from "./pages/Login";
import DashboardAdmin from "./pages/admin/DashboardAdmin";
import Prasarana from "./pages/Prasarana";
import PeminjamanAdmin from "./pages/admin/PeminjamanAdmin";
import PengumumanAdmin from "./pages/admin/PengumumanAdmin";

import DashboardSiswa from "./pages/siswa/DashboardSiswa";
import PeminjamanSiswa from "./pages/siswa/PeminjamanSiswa";
import PengumumanSiswa from "./pages/siswa/PengumumanSiswa";
import RiwayatSiswa from "./pages/siswa/RiwayatSiswa";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Route */}
          <Route path="/" element={<Login />} />

          {/* ADMIN ROUTE */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute role={["admin"]}>
                <DashboardAdmin />
              </ProtectedRoute>
            }
          />
          <Route
            path="/prasarana"
            element={
              <ProtectedRoute role={["admin"]}>
                <Prasarana />
              </ProtectedRoute>
            }
          />
          <Route
            path="/peminjaman"
            element={
              <ProtectedRoute role={["admin"]}>
                <PeminjamanAdmin />
              </ProtectedRoute>
            }
          />
          <Route
            path="/pengumuman"
            element={
              <ProtectedRoute role={["admin"]}>
                <PengumumanAdmin />
              </ProtectedRoute>
            }
          />

          {/* SISWA ROUTE */}
          <Route
            path="/siswa/dashboard"
            element={
              <ProtectedRoute role={["siswa"]}>
                <DashboardSiswa />
              </ProtectedRoute>
            }
          />
          <Route
            path="/siswa/peminjaman"
            element={
              <ProtectedRoute role={["siswa"]}>
                <PeminjamanSiswa />
              </ProtectedRoute>
            }
          />
          <Route
            path="/siswa/pengumuman"
            element={
              <ProtectedRoute role={["siswa"]}>
                <PengumumanSiswa />
              </ProtectedRoute>
            }
          />
          <Route
            path="/siswa/riwayat"
            element={
              <ProtectedRoute role={["siswa"]}>
                <RiwayatSiswa />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
