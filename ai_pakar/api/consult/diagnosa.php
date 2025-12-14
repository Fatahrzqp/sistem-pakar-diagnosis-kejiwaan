<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

include "../koneksi.php";

$input = json_decode(file_get_contents("php://input"), true);
$answers = $input['answers'] ?? []; // expected: { "P01": ["G01","G02"], "P02": ["G08"] }

if (!is_array($answers)) {
    echo json_encode(['status'=>'error','message'=>'Invalid answers format']);
    exit;
}

$results = [];
foreach ($answers as $kodeP => $yesList) {
    // ambil semua gejala rule untuk penyakit ini
    $stmt = mysqli_prepare($conn, "SELECT kode_gejala FROM rule WHERE kode_penyakit = ? ORDER BY urutan ASC");
    mysqli_stmt_bind_param($stmt, "s", $kodeP);
    mysqli_stmt_execute($stmt);
    $res = mysqli_stmt_get_result($stmt);
    $rule_gejala = [];
    while ($r = mysqli_fetch_assoc($res)) $rule_gejala[] = $r['kode_gejala'];

    $total = count($rule_gejala);
    $matched = 0;
    if ($total > 0 && is_array($yesList)) {
        foreach ($rule_gejala as $g) {
            if (in_array($g, $yesList)) $matched++;
        }
        $percent = round(($matched / $total) * 100, 2);
    } else {
        $percent = 0.0;
    }

    // ambil detail penyakit
    $stmt2 = mysqli_prepare($conn, "SELECT nama_penyakit, penyebab, solusi FROM penyakit WHERE kode_penyakit = ?");
    mysqli_stmt_bind_param($stmt2, "s", $kodeP);
    mysqli_stmt_execute($stmt2);
    $res2 = mysqli_stmt_get_result($stmt2);
    $p = mysqli_fetch_assoc($res2);

    $results[] = [
        'kode_penyakit' => $kodeP,
        'nama_penyakit' => $p['nama_penyakit'] ?? $kodeP,
        'penyebab' => $p['penyebab'] ?? '',
        'solusi' => $p['solusi'] ?? '',
        'matched' => $matched,
        'total' => $total,
        'percent' => $percent,
        'yes_list' => $yesList
    ];
}

// urut descending by percent
usort($results, function($a,$b){ return $b['percent'] <=> $a['percent']; });

echo json_encode(['status'=>'success','results'=>$results]);
