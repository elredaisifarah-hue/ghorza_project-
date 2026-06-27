<?php

if ($_SERVER['HTTP_HOST'] === 'localhost' || $_SERVER['HTTP_HOST'] === '127.0.0.1') {
    $host     = "localhost";
    $db_name  = "ghorza";
    $username = "root";
    $password = "";
} else {
    $host     = "sql312.infinityfree.com";
    $db_name  = "if0_42100450_ghorza";
    $username = "if0_42100450";
    $password = "ndRAIvk5evekzL";
}

try {
    $conn = new PDO(
        "mysql:host=$host;dbname=$db_name;charset=utf8mb4",
        $username, $password
    );
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $conn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "فشل الاتصال بقاعدة البيانات: " . $e->getMessage()
    ]);
    exit;
}
?>