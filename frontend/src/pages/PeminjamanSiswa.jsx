import { useEffect, useState } from "react";
import api from "../api/axios";

export default function PeminjamanSiswa() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    api.get("/peminjaman/history").then((res) => {
      setHistory(res.data.data);
    });
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Riwayat Peminjaman</h1>

      <table className="w-full bg-white">
        <thead>
          <tr>
            <th>Prasarana</th>
            <th>Tanggal</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {history.map((h) => (
            <tr key={h.id} className="text-center">
              <td>{h.prasarana}</td>
              <td>{h.tanggal_pinjam}</td>
              <td>{h.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
