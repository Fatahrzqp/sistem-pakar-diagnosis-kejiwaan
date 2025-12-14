import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-[#f8faff] to-[#eef2ff]">

      {/* ================= HERO SECTION ================= */}
      <section className="flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* TEXT */}
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight mb-6">
              Sistem Pakar Diagnosis  
              <span className="block text-indigo-600">
                Gangguan Kejiwaan
              </span>
            </h1>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Aplikasi berbasis sistem pakar untuk membantu mendeteksi
              indikasi awal gangguan kejiwaan berdasarkan gejala yang Anda alami.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/konsultasi"
                className="px-6 py-4 bg-indigo-600 hover:bg-white text-white font-semibold rounded-xl shadow-md transition-all text-center"
              >
                Mulai Konsultasi
              </Link>

            </div>
          </div>

          {/* IMAGE */}
          <div className="flex justify-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4105/4105448.png"
              alt="Mental Health"
              className="w-72 animate-floating"
            />
          </div>
        </div>
      </section>

      {/* ================= STATISTIK ================= */}
      <section className="bg-white py-12 shadow-inner">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

          <div>
            <h2 className="text-3xl font-bold text-indigo-600">100+</h2>
            <p className="text-gray-600 text-sm mt-2">
              Data Gejala & Aturan
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-indigo-600">10+</h2>
            <p className="text-gray-600 text-sm mt-2">
              Jenis Gangguan Kejiwaan
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-indigo-600">Cepat</h2>
            <p className="text-gray-600 text-sm mt-2">
              Proses Diagnosa Otomatis
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-indigo-600">Akurat</h2>
            <p className="text-gray-600 text-sm mt-2">
              Berdasarkan Basis Pengetahuan
            </p>
          </div>
        </div>
      </section>

      {/* ================= CARA KERJA ================= */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Alur Konsultasi Sistem
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3 text-indigo-600">
                1. Isi Identitas
              </h3>
              <p className="text-gray-600 text-sm">
                Pengguna mengisi data identitas dasar sebelum melakukan konsultasi.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3 text-indigo-600">
                2. Jawab Pertanyaan
              </h3>
              <p className="text-gray-600 text-sm">
                Sistem akan menampilkan pertanyaan berdasarkan gejala yang dipilih.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3 text-indigo-600">
                3. Hasil Diagnosa
              </h3>
              <p className="text-gray-600 text-sm">
                Sistem menampilkan hasil diagnosa gangguan kejiwaan yang terdeteksi.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ANIMATION */}
      <style>
        {`
          @keyframes floating {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0px); }
          }
          .animate-floating {
            animation: floating 3s ease-in-out infinite;
          }
        `}
      </style>

    </div>
  );
}
