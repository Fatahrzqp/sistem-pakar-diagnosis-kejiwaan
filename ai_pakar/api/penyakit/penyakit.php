<?php
// sispakar_api/penyakit.php
include "koneksi.php";
$q = mysqli_query($conn, "SELECT id, kode_penyakit, nama_penyakit, penyebab, solusi FROM penyakit ORDER BY kode_penyakit");
$data = [];
while ($d = mysqli_fetch_assoc($q)) $data[] = $d;
echo json_encode($data);
?>
