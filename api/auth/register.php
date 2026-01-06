<?php
include "../koneksi.php";

$data = json_decode(file_get_contents("php://input"), true);

$nama = $data["nama"] ?? "";
$email = $data["email"] ?? "";
$password = $data["password"] ?? "";

if ($nama == "" || $email == "" || $password == "") {
    echo json_encode(["status" => "error", "message" => "Semua field wajib diisi"]);
    exit;
}

// cek email
$q = mysqli_query($conn, "SELECT id FROM user WHERE email='$email'");
if (mysqli_num_rows($q) > 0) {
    echo json_encode(["status" => "error", "message" => "Email sudah digunakan"]);
    exit;
}

$pw_hash = password_hash($password, PASSWORD_DEFAULT);

mysqli_query($conn, "INSERT INTO user (nama, email, password) VALUES ('$nama', '$email', '$pw_hash')");

echo json_encode(["status" => "success"]);
?>
