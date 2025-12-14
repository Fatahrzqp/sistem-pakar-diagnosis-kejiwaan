<?php
// sispakar_api/rule.php
include "koneksi.php";
$sql = "
SELECT r.id, r.kode_penyakit, r.kode_gejala, g.nama_gejala
FROM rule r LEFT JOIN gejala g ON g.kode_gejala = r.kode_gejala
ORDER BY r.kode_penyakit, r.id
";
$q = mysqli_query($conn, $sql);
$data = [];
while($r = mysqli_fetch_assoc($q)) $data[] = $r;
echo json_encode($data);
?>
