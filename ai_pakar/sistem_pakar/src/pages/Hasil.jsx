import { useEffect, useState } from "react";

export default function Hasil() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const r = JSON.parse(localStorage.getItem("last_diagnosa") || "[]");
    setResults(r);
  }, []);

  if (!results || results.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="mx-auto max-w-xl rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">Belum ada hasil</h2>
            <p className="mt-2 text-sm text-gray-600">
              Silakan lakukan konsultasi terlebih dahulu untuk melihat hasil diagnosa.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const top = results?.[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        {/* Header */}
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 text-center">
            <p className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700">
              Hasil Konsultasi
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900">
              Hasil Diagnosa
            </h2>
            <p className="mt-2 text-gray-600">
              Ringkasan kecocokan berdasarkan gejala yang Anda jawab.
            </p>
          </div>

          {/* Highlight Top Result */}
          {top && (
            <div className="mb-6 rounded-2xl border border-indigo-200 bg-white p-6 shadow-sm md:p-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-700">
                      Diagnosa Teratas
                    </span>
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
                      {top.kode_penyakit}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-extrabold text-gray-900">
                    {top.nama_penyakit}
                  </h3>

                  <p className="mt-2 text-sm text-gray-600">
                    <span className="font-semibold text-gray-800">Penyebab:</span>{" "}
                    {top.penyebab}
                  </p>
                </div>

                <div className="rounded-2xl bg-indigo-50 p-5 text-center ring-1 ring-indigo-100 md:min-w-[200px]">
                  <div className="text-4xl font-extrabold text-indigo-700">
                    {top.percent}%
                  </div>
                  <div className="mt-1 text-sm font-medium text-indigo-700">
                    Kecocokan
                  </div>
                  <div className="mt-2 text-xs text-gray-600">
                    Matched {top.matched} / {top.total} gejala
                  </div>
                </div>
              </div>

              {/* Progress */}
              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between text-sm text-gray-600">
                  <span>Progress kecocokan</span>
                  <span className="font-semibold text-gray-900">{top.percent}%</span>
                </div>
                <div className="h-3 w-full rounded-full bg-gray-100">
                  <div
                    className="h-3 rounded-full bg-indigo-600 transition-all"
                    style={{ width: `${Math.min(Math.max(Number(top.percent) || 0, 0), 100)}%` }}
                  />
                </div>
              </div>

              {/* Solution */}
              <div className="mt-6 rounded-2xl bg-gray-50 p-5 ring-1 ring-gray-100">
                <div className="text-sm font-semibold text-gray-900">Solusi</div>
                <p className="mt-2 text-sm text-gray-700 leading-relaxed">
                  {top.solusi}
                </p>
              </div>
            </div>
          )}

          {/* List Results */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Detail Hasil</h3>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                {results.length} kandidat
              </span>
            </div>

            <div className="space-y-4">
              {results.map((r, idx) => {
                const percent = Math.min(Math.max(Number(r.percent) || 0, 0), 100);
                const isTop = idx === 0;

                return (
                  <div
                    key={r.kode_penyakit}
                    className={[
                      "rounded-2xl border p-5 shadow-sm transition",
                      isTop
                        ? "border-indigo-200 bg-indigo-50/40"
                        : "border-gray-200 bg-white hover:border-indigo-200 hover:bg-indigo-50/20",
                    ].join(" ")}
                  >
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          {isTop && (
                            <span className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white">
                              TOP
                            </span>
                          )}
                          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                            {r.kode_penyakit}
                          </span>
                        </div>

                        <div className="mt-2 text-lg font-extrabold text-gray-900">
                          {r.nama_penyakit}
                        </div>

                        <div className="mt-1 text-sm text-gray-600">
                          <span className="font-semibold text-gray-800">Penyebab:</span>{" "}
                          {r.penyebab}
                        </div>
                      </div>

                      <div className="md:text-right">
                        <div className="text-3xl font-extrabold text-gray-900">
                          {r.percent}%
                        </div>
                        <div className="text-sm text-gray-500">Kecocokan</div>
                        <div className="mt-1 text-xs text-gray-500">
                          Matched {r.matched} / {r.total} gejala
                        </div>
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="h-2.5 w-full rounded-full bg-gray-100">
                        <div
                          className="h-2.5 rounded-full bg-indigo-600 transition-all"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl bg-gray-50 p-4 ring-1 ring-gray-100">
                      <div className="text-sm font-semibold text-gray-900">
                        Solusi
                      </div>
                      <p className="mt-2 text-sm text-gray-700 leading-relaxed">
                        {r.solusi}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-6 text-center text-xs text-gray-500">
              Catatan: hasil ini bersifat indikatif dan tidak menggantikan konsultasi profesional.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}