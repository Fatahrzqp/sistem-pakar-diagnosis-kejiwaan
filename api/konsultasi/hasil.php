<?php
// sispakar_api/hasil.php
include "koneksi.php";
$id = $_GET['id'] ?? null;

if ($id) {
    $stmt = mysqli_prepare($conn, "SELECT * FROM hasil WHERE id = ?");
    mysqli_stmt_bind_param($stmt, "i", $id);
    mysqli_stmt_execute($stmt);
    $res = mysqli_stmt_get_result($stmt);
    $d = mysqli_fetch_assoc($res);
    echo json_encode($d);
} else {
    // jika id tidak diberikan, kembalikan semua ringkasan
    $q = mysqli_query($conn, "SELECT id, nama, hasil_konsultasi, tgl FROM hasil ORDER BY tgl DESC");
    $data = [];
    while($row = mysqli_fetch_assoc($q)) $data[] = $row;
    echo json_encode($data);
}
?>
