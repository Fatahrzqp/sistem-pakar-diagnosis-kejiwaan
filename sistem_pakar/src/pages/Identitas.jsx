import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Identitas() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    nama: "",
    jenis_kelamin: "",
    alamat: "",
    no_hp: "",
  });

  const handle = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const next = () => {
    localStorage.setItem("user_info", JSON.stringify(data));
    navigate("/hasil");
  };

  return (
    <div className="w-full min-h-screen bg-white flex items-center justify-center px-4">

      {/* Card */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-2xl p-8 animate-fadeIn">

        {/* Title */}
        <h2 className="text-3xl font-semibold text-center text-black mb-3">
          Data Identitas
        </h2>
        <p className="text-center text-black text-sm mb-6">
          Informasi ini membantu hasil diagnosis lebih akurat. Data Anda aman.
        </p>

        {/* Input Fields */}
        <div className="space-y-4">
          <input
            className="w-full bg-white/10 text-black border border-black rounded-xl px-4 py-3"
            placeholder="Nama Lengkap"
            name="nama"
            onChange={handle}
          />

          <select
            className="w-full bg-white/10 text-black border border-black rounded-xl px-4 py-3"
            name="jenis_kelamin"
            onChange={handle}
            defaultValue=""
          >
            <option value="" disabled className="text-black">
              Pilih Jenis Kelamin
            </option>
            <option value="Laki-laki" className="text-black">
              Laki-laki
            </option>
            <option value="Perempuan" className="text-black">
              Perempuan
            </option>
          </select>

          <input
            className="w-full bg-white/10 text-black border border-black rounded-xl px-4 py-3"
            placeholder="Alamat"
            name="alamat"
            onChange={handle}
          />

          <input
            className="w-full bg-white/10 text-black border border-black rounded-xl px-4 py-3"
            placeholder="No HP / WhatsApp"
            name="no_hp"
            onChange={handle}
          />
        </div>

        {/* Button */}
        <button
          onClick={next}
          className="w-full mt-6 py-3 bg-[#5e60ce] text-white font-semibold rounded-xl hover:scale-[1.03] transition-all duration-300 shadow-lg"
        >
          Lanjut
        </button>
      </div>
    </div>
  );
}
