<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include "../koneksi.php";

$input = json_decode(file_get_contents("php://input"), true);
$starter = $input['starter'] ?? []; // array kode_gejala

if (!is_array($starter)) $starter = [];

if (count($starter) === 0) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Pilih minimal satu starter'
    ]);
    exit;
}

// Ambil penyakit yang memiliki salah satu starter
$in = "'" . implode("','", $starter) . "'";
$sql = "
SELECT DISTINCT p.kode_penyakit, p.nama_penyakit
FROM rule r
JOIN penyakit p ON p.kode_penyakit = r.kode_penyakit
WHERE r.kode_gejala IN ($in)
ORDER BY p.kode_penyakit
";

$q = mysqli_query($conn, $sql);
$penyakit = [];

while ($p = mysqli_fetch_assoc($q)) {

    $kode = $p['kode_penyakit'];

    // Ambil semua rule lengkap (kode + teks gejala)
        $stmt = mysqli_prepare($conn, "
            SELECT r.kode_gejala, g.nama_gejala
            FROM rule r
            JOIN gejala g ON g.kode_gejala = r.kode_gejala
            WHERE r.kode_penyakit = ?
            ORDER BY r.urutan ASC
        ");

    mysqli_stmt_bind_param($stmt, "s", $kode);
    mysqli_stmt_execute($stmt);
    $res = mysqli_stmt_get_result($stmt);

    $rules = [];
    while ($r = mysqli_fetch_assoc($res)) {
        $rules[] = [
            'kode' => $r['kode_gejala'],
            'teks' => $r['nama_gejala']
        ];
    }

    $penyakit[] = [
        'kode_penyakit' => $kode,
        'nama_penyakit' => $p['nama_penyakit'],
        'rules' => $rules
    ];
}

echo json_encode([
    'status' => 'success',
    'penyakit' => $penyakit
]);