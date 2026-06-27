<?php

include_once '../config/headers.php';
include_once '../config/database.php';

$data = json_decode(file_get_contents("php://input"), true);

if (empty($data['category_name'])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "اسم التصنيف مطلوب"
    ]);
    exit;
}

try {
    $check = $conn->prepare("SELECT category_id FROM categories WHERE category_name = ?");
    $check->execute([$data['category_name']]);
    if ($check->rowCount() > 0) {
        http_response_code(409);
        echo json_encode([
            "success" => false,
            "message" => "هذا التصنيف موجود بالفعل"
        ]);
        exit;
    }

    $stmt = $conn->prepare("INSERT INTO categories (category_name) VALUES (?)");
    $stmt->execute([$data['category_name']]);

    http_response_code(201);
    echo json_encode([
        "success"     => true,
        "message"     => "تم إضافة التصنيف بنجاح",
        "category_id" => $conn->lastInsertId()
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ]);
}
?>