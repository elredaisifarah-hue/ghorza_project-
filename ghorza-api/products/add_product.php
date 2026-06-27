<?php

include_once '../config/headers.php';
include_once '../config/database.php';

$data = json_decode(file_get_contents("php://input"), true);

if (
    empty($data['store_id']) ||
    empty($data['category_id']) ||
    empty($data['name']) ||
    !isset($data['price'])
) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "الرجاء تعبئة الحقول الأساسية (المتجر، التصنيف، الاسم، السعر)"
    ]);
    exit;
}

if (!is_numeric($data['price']) || $data['price'] < 0) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "السعر غير صحيح"
    ]);
    exit;
}

try {
    $sql = "INSERT INTO products
            (store_id, category_id, name, description, price, size, color, image, stock)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->execute([
        $data['store_id'],
        $data['category_id'],
        $data['name'],
        $data['description'] ?? null,
        $data['price'],
        $data['size']  ?? null,
        $data['color'] ?? null,
        $data['image'] ?? null,
        $data['stock'] ?? 0
    ]);

    http_response_code(201);
    echo json_encode([
        "success"    => true,
        "message"    => "تم إضافة المنتج بنجاح",
        "product_id" => $conn->lastInsertId()
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ]);
}
?>