<?php

include_once '../config/headers.php';
include_once '../config/database.php';

$data = json_decode(file_get_contents("php://input"), true);

if (empty($data['product_id'])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "معرّف المنتج مطلوب"
    ]);
    exit;
}

if (
    empty($data['category_id']) ||
    empty($data['name']) ||
    !isset($data['price'])
) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "الرجاء تعبئة الحقول الأساسية"
    ]);
    exit;
}

try {
    $sql = "UPDATE products
            SET category_id = ?, name = ?, description = ?, price = ?,
                size = ?, color = ?, image = ?, stock = ?
            WHERE product_id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->execute([
        $data['category_id'],
        $data['name'],
        $data['description'] ?? null,
        $data['price'],
        $data['size']  ?? null,
        $data['color'] ?? null,
        $data['image'] ?? null,
        $data['stock'] ?? 0,
        $data['product_id']
    ]);

    echo json_encode([
        "success" => true,
        "message" => "تم تعديل المنتج بنجاح"
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ]);
}
?>