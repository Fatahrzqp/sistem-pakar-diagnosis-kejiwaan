<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include "../koneksi.php";

$data = json_decode(file_get_contents("php://input"), true);

$email = $data["email"] ?? "";
$password = $data["password"] ?? "";

if ($email === "" || $password === "") {
    echo json_encode([
        "status" => "error",
        "message" => "Email dan password harus diisi"
    ]);
    exit;
}

// PENTING: Sesuaikan dengan tabel yang benar -> "user"
$q = mysqli_prepare($conn, "SELECT * FROM user WHERE email = ?");
mysqli_stmt_bind_param($q, "s", $email);
mysqli_stmt_execute($q);
$result = mysqli_stmt_get_result($q);
$user = mysqli_fetch_assoc($result);

if (!$user) {
    echo json_encode([
        "status" => "error",
        "message" => "Akun tidak ditemukan. Silakan daftar terlebih dahulu!"
    ]);
    exit;
}

if (!password_verify($password, $user["password"])) {
    echo json_encode([
        "status" => "error",
        "message" => "Password salah!"
    ]);
    exit;
}

echo json_encode([
    "status" => "success",
    "message" => "Login berhasil",
    "user" => [
        "id" => $user["id"],
        "nama" => $user["nama"],
        "email" => $user["email"]
    ]
]);
?>
