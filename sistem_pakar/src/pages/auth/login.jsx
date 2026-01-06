import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");

  const login = async () => {
    try {
      const res = await api.post("auth/login.php", form);
      console.log("Response login:", res.data);

      if (res.data.status === "success") {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        navigate("/"); // Redirect ke Home
      } else {
        setMsg(res.data.message);
      }
    } catch (error) {
      setMsg("Gagal terhubung ke server!");
      console.error(error);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#eef1f8] to-[#dfe4ef] flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white/40 backdrop-blur-xl border border-white/30 shadow-2xl p-10 rounded-2xl animate-fadeIn">
        
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Selamat Datang
        </h2>
        <p className="text-center text-gray-600 mb-6 text-sm">
          Masuk untuk melanjutkan konsultasi.
        </p>

        <div className="space-y-4">
          <input
            placeholder="Email"
            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-800 focus:ring-2 focus:ring-indigo-400 outline-none shadow-sm"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-800 focus:ring-2 focus:ring-indigo-400 outline-none shadow-sm"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        <button
          onClick={login}
          className="w-full mt-6 py-3 bg-[#5e60ce] hover:bg-[#4d4fae] text-white font-semibold rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.03]"
        >
          Login
        </button>

        <p className="text-center mt-4 text-red-500 text-sm">{msg}</p>

        <p className="text-center mt-6 text-gray-600 text-sm">
          Belum punya akun?{" "}
          <Link 
            to="/register" 
            className="text-[#5e60ce] font-semibold hover:underline"
          >
            Daftar di sini
          </Link>
        </p>

      </div>

      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(15px); }
            100% { opacity: 1; transform: translateY(0); }
          }

          .animate-fadeIn {
            animation: fadeIn 0.7s ease-out forwards;
          }
        `}
      </style>

    </div>
  );
}
