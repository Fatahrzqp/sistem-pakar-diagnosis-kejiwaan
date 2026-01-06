import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-gray-300">
      {/* ===== MAIN FOOTER ===== */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Sistem Pakar</h2>
          <p className="text-sm leading-relaxed text-gray-400">
            Aplikasi sistem pakar berbasis web untuk membantu mendeteksi
            indikasi awal gangguan kejiwaan berdasarkan gejala yang dialami
            pengguna.
          </p>
        </div>

        {/* MENU */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Menu</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-indigo-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/konsultasi"
                className="hover:text-indigo-400 transition"
              >
                Konsultasi
              </Link>
            </li>
            <li>
              <Link to="/hasil" className="hover:text-indigo-400 transition">
                Hasil Diagnosa
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-indigo-400 transition">
                Login
              </Link>
            </li>
          </ul>
        </div>

        {/* FITUR */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Fitur Utama</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Diagnosa Gangguan Kejiwaan</li>
            <li>Basis Pengetahuan Pakar</li>
            <li>Aturan Forward Chaining</li>
            <li>Riwayat Konsultasi</li>
          </ul>
        </div>

        {/* INFORMASI */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Informasi</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Sistem ini bersifat pendukung keputusan dan tidak menggantikan peran
            psikolog atau tenaga medis profesional.
          </p>
        </div>
      </div>

      {/* ===== BOTTOM FOOTER ===== */}
      <div className="border-t border-gray-700 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Sistem Pakar Diagnosis Gangguan Kejiwaan
      </div>
    </footer>
  );
}
