<?php

include_once '../config/headers.php';
include_once '../config/database.php';

try {
    $stmt = $conn->query("SELECT category_id, category_name FROM categories ORDER BY category_name");
    $categories = $stmt->fetchAll();

    echo json_encode([
        "success"    => true,
        "categories" => $categories
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ]);
}

?>