import { Link } from "react-router-dom";

export default function AdminNavbar() {
  return (
    <div className="w-full bg-gray-800 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">Admin Panel</h1>

      <div className="flex gap-5">
        <Link to="/admin/dashboard" className="hover:text-blue-300">Dashboard</Link>
        <Link to="/admin/gejala" className="hover:text-blue-300">Gejala</Link>
        <Link to="/admin/penyakit" className="hover:text-blue-300">Penyakit</Link>
        <Link to="/admin/rule" className="hover:text-blue-300">Rule</Link>
        <Link to="/admin/konsultasi" className="hover:text-blue-300">Laporan</Link>
        <Link to="/admin/login" className="hover:text-red-300">Logout</Link>
      </div>
    </div>
  );
}
