<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit();
}

$DB_HOST = "localhost";
$DB_USER = "root";
$DB_PASS = ""; // ganti kalau punya password
$DB_NAME = "sispakar_kejiwaan";

$conn = mysqli_connect($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME);

if (!$conn) {
    http_response_code(500);
    echo json_encode(["error" => mysqli_connect_error()]);
    exit;
}

mysqli_set_charset($conn, "utf8mb4");
?>