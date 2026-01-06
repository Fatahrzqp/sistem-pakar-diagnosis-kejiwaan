<?php
include "../koneksi.php";

$data = json_decode(file_get_contents("php://input"), true);

$nama = $data["nama"];
$jk = $data["jenis_kelamin"];
$alamat = $data["alamat"];
$no_hp = $data["no_hp"];
$hasil = $data["hasil_konsultasi"];
$detail = $data["detail"];

$stmt = mysqli_prepare(
    $conn,
    "INSERT INTO hasil (nama, jenis_kelamin, alamat, no_hp, hasil_konsultasi, detail) 
    VALUES (?, ?, ?, ?, ?, ?)"
);
mysqli_stmt_bind_param($stmt, "ssssss", $nama, $jk, $alamat, $no_hp, $hasil, $detail);

mysqli_stmt_execute($stmt);

echo json_encode(["success" => true]);
?>
