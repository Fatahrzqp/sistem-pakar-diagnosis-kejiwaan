<?php
include __DIR__ . "/koneksi.php"; // FIX PATH

$data = json_decode(file_get_contents("php://input"), true);
$gejala_user = $data['gejala'] ?? [];

if (!is_array($gejala_user)) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "gejala harus array kode_gejala"
    ]);
    exit();
}

// Ambil semua penyakit
$q_p = mysqli_query($conn, "
    SELECT kode_penyakit, nama_penyakit, penyebab, solusi 
    FROM penyakit 
    ORDER BY kode_penyakit
");

$found = null;

while ($p = mysqli_fetch_assoc($q_p)) {
    $kodeP = $p['kode_penyakit'];

    // Ambil gejala rule penyakit ini
    $stmt = mysqli_prepare($conn, "SELECT kode_gejala FROM rule WHERE kode_penyakit = ?");
    mysqli_stmt_bind_param($stmt, "s", $kodeP);
    mysqli_stmt_execute($stmt);
    $res = mysqli_stmt_get_result($stmt);

    $rule_gejala = [];
    while ($r = mysqli_fetch_assoc($res)) {
        $rule_gejala[] = $r['kode_gejala'];
    }

    if (count($rule_gejala) === 0) continue;

    // Forward chaining sederhana: semua rule_gejala harus ada dalam input user
    $diff = array_diff($rule_gejala, $gejala_user);
    if (empty($diff)) {
        $found = $p;
        break; // penyakit ditemukan, stop
    }
}

echo json_encode(["penyakit" => $found]);
?>
