<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

include "../koneksi.php";

// daftar starter gejala (fixed)
$starter_codes = ['G01','G08','G11','G13','G16','G20','G21','G23','G26','G30','G37','G40'];

$in = "'" . implode("','", $starter_codes) . "'";
$sql = "SELECT kode_gejala, nama_gejala FROM gejala WHERE kode_gejala IN ($in) ORDER BY FIELD(kode_gejala," . implode(',', array_map(function($g){return "'$g'";}, $starter_codes)) . ")";
$q = mysqli_query($conn, $sql);
$data = [];
while ($r = mysqli_fetch_assoc($q)) $data[] = $r;
echo json_encode(['starter' => $data]);
