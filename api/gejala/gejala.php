<?php
include "../koneksi.php";

$query = mysqli_query($conn, "SELECT id, kode_gejala, nama_gejala FROM gejala ORDER BY kode_gejala");

$data = [];
while ($row = mysqli_fetch_assoc($query)) {
    $data[] = $row;
}

echo json_encode($data);
?>