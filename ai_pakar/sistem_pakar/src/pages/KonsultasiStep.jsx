import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function KonsultasiStep() {
  const navigate = useNavigate();

  const [starter, setStarter] = useState([]);
  const [selectedStarter, setSelectedStarter] = useState([]);

  const [penyakits, setPenyakits] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [ruleIdx, setRuleIdx] = useState(0);

  const [answers, setAnswers] = useState({});

  // PHASE
  // identitas → starter → asking
  const [phase, setPhase] = useState("identitas");

  // FORM IDENTITAS
  const [identitas, setIdentitas] = useState({
    nama: "",
    jenis_kelamin: "",
    alamat: "",
    no_hp: "",
  });

  useEffect(() => {
    if (phase === "starter") {
      api.get("consult/starter.php")
        .then((res) => setStarter(res.data.starter || []))
        .catch((err) => console.error(err));
    }
  }, [phase]);

  const toggleStarter = (kode) => {
    if (selectedStarter.includes(kode)) {
      setSelectedStarter(selectedStarter.filter((x) => x !== kode));
    } else {
      if (selectedStarter.length >= 2) return;
      setSelectedStarter([...selectedStarter, kode]);
    }
  };

  // IDENTITAS → MULAI KONSULTASI
  const goToStarter = () => {
    const { nama, jenis_kelamin, alamat, no_hp } = identitas;
    if (!nama || !jenis_kelamin || !alamat || !no_hp) {
      alert("Lengkapi semua identitas!");
      return;
    }
    setPhase("starter");
  };

  // MULAI PERTANYAAN
  const startQuestions = async () => {
    if (selectedStarter.length === 0) {
      alert("Pilih minimal 1 gejala awal.");
      return;
    }

    try {
      const res = await api.post("consult/next_question.php", {
        starter: selectedStarter,
      });

      if (res.data.status === "success") {
        setPenyakits(res.data.penyakit);
        setPhase("asking");
        setCurrentIdx(0);
        setRuleIdx(0);
      } else {
        alert("Gagal mengambil rule");
      }
    } catch (err) {
      console.error(err);
      alert("Error API");
    }
  };

  // JAWAB YA / TIDAK
  const answerCurrent = (yes) => {
    const p = penyakits[currentIdx];
    const g = p.rules[ruleIdx];

    if (!answers[p.kode_penyakit]) answers[p.kode_penyakit] = [];

    if (yes) answers[p.kode_penyakit].push(g.kode);

    if (ruleIdx + 1 < p.rules.length) {
      setRuleIdx(ruleIdx + 1);
    } else {
      moveToNextPenyakit();
    }

    setAnswers({ ...answers });
  };

  // KETIKA SEMUA PERTANYAAN SELESAI → SIMPAN → HALAMAN HASIL
  const moveToNextPenyakit = async () => {
    if (currentIdx + 1 < penyakits.length) {
      setCurrentIdx(currentIdx + 1);
      setRuleIdx(0);
    } else {
      await finishAll();
    }
  };

  // SIMPAN KE DB → KE HALaman HASIL
  const finishAll = async () => {
    try {
      const res = await api.post("consult/diagnosa.php", { answers });

      if (res.data.status !== "success") {
        alert("Gagal diagnosa");
        return;
      }

      const results = res.data.results;
      const top = results[0] || null;

      await api.post("konsultasi/konsultasi_add.php", {
        ...identitas,
        hasil_konsultasi: top ? top.nama_penyakit : "Tidak terdeteksi",
        detail: JSON.stringify({ answers, results }),
      });

      localStorage.setItem("last_diagnosa", JSON.stringify(results));

      navigate("/hasil");
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan hasil");
    }
  };

  // ================= UI: IDENTITAS =================
  if (phase === "identitas") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="mx-auto w-full max-w-2xl">
            <div className="mb-6 text-center">
              <p className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700">
                Konsultasi • Langkah 1
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900">
                Data Identitas
              </h2>
              <p className="mt-2 text-gray-600">
                Isi identitas terlebih dahulu sebelum memulai konsultasi.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Nama lengkap
                  </label>
                  <input
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-800 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                    placeholder="Masukkan nama lengkap"
                    onChange={(e) =>
                      setIdentitas({ ...identitas, nama: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Jenis kelamin
                  </label>
                  <select
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-800 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                    onChange={(e) =>
                      setIdentitas({
                        ...identitas,
                        jenis_kelamin: e.target.value,
                      })
                    }
                  >
                    <option value="">Pilih jenis kelamin</option>
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Nomor HP
                  </label>
                  <input
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-800 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                    placeholder="08xxxxxxxxxx"
                    onChange={(e) =>
                      setIdentitas({ ...identitas, no_hp: e.target.value })
                    }
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Alamat
                  </label>
                  <input
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-800 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                    placeholder="Masukkan alamat"
                    onChange={(e) =>
                      setIdentitas({ ...identitas, alamat: e.target.value })
                    }
                  />
                </div>
              </div>

              <button
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
                onClick={goToStarter}
              >
                Mulai Konsultasi
              </button>

              <p className="mt-4 text-center text-xs text-gray-500">
                Data Anda digunakan untuk pencatatan hasil konsultasi.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ================= UI: STARTER =================
  if (phase === "starter") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="mx-auto w-full max-w-4xl">
            <div className="mb-6 text-center">
              <p className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700">
                Konsultasi • Langkah 2
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900">
                Pertanyaan Awal
              </h2>
              <p className="mt-2 text-gray-600">
                Pilih maksimal <b>2</b> gejala awal untuk memulai alur konsultasi.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm text-gray-600">
                  Dipilih:{" "}
                  <span className="font-semibold text-gray-900">
                    {selectedStarter.join(", ") || "-"}
                  </span>
                </div>

                <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                  Maks. 2 pilihan
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {starter.map((s) => {
                  const selected = selectedStarter.includes(s.kode_gejala);
                  return (
                    <button
                      key={s.kode_gejala}
                      onClick={() => toggleStarter(s.kode_gejala)}
                      className={[
                        "group rounded-2xl border p-4 text-left shadow-sm transition",
                        selected
                          ? "border-indigo-300 bg-indigo-50 ring-4 ring-indigo-100"
                          : "border-gray-200 bg-white hover:border-indigo-200 hover:bg-indigo-50/40",
                      ].join(" ")}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-sm font-semibold text-indigo-700">
                            {s.kode_gejala}
                          </div>
                          <div className="mt-1 text-sm text-gray-900">
                            {s.nama_gejala}
                          </div>
                        </div>

                        <span
                          className={[
                            "mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border text-[11px] font-bold",
                            selected
                              ? "border-indigo-400 bg-indigo-600 text-white"
                              : "border-gray-300 bg-white text-gray-400 group-hover:border-indigo-300 group-hover:text-indigo-600",
                          ].join(" ")}
                        >
                          ✓
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                <button
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
                  onClick={startQuestions}
                >
                  Lanjut
                </button>
              </div>
            </div>

            <p className="mt-4 text-center text-xs text-gray-500">
              Sistem akan menanyakan gejala lanjutan berdasarkan pilihan awal Anda.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ================= UI: ASKING =================
  if (phase === "asking") {
    const p = penyakits[currentIdx];
    const g = p.rules[ruleIdx];

    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="mx-auto w-full max-w-3xl">
            <div className="mb-6 text-center">
              <p className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700">
                Konsultasi • Langkah 3
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900">
                Pertanyaan Gejala
              </h2>
              <p className="mt-2 text-gray-600">
                Jawab sesuai kondisi yang Anda alami.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
              <div className="mb-5 flex flex-col items-center gap-2 text-center">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-700">
                  {p.kode_penyakit} — {p.nama_penyakit}
                </span>
                <p className="text-sm text-gray-600">
                  Penyakit {currentIdx + 1} / {penyakits.length} • Gejala{" "}
                  {ruleIdx + 1} / {p.rules.length}
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-5 ring-1 ring-gray-100">
                <p className="text-lg font-semibold text-gray-900">{g.teks}</p>
                <p className="mt-2 text-sm text-gray-500">Kode gejala: {g.kode}</p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  onClick={() => answerCurrent(true)}
                  className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200"
                >
                  Ya, saya mengalami
                </button>

                <button
                  onClick={() => answerCurrent(false)}
                  className="inline-flex items-center justify-center rounded-xl bg-rose-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-200"
                >
                  Tidak
                </button>
              </div>
            </div>

            <p className="mt-4 text-center text-xs text-gray-500">
              Setelah semua pertanyaan selesai, sistem akan menampilkan hasil diagnosa.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mx-auto max-w-xl rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm">
          <div className="text-lg font-semibold text-gray-900">Memproses...</div>
          <p className="mt-2 text-sm text-gray-600">Mohon tunggu sebentar.</p>
        </div>
      </div>
    </div>
  );
}

export default KonsultasiStep