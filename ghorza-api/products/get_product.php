<?php

include_once '../config/headers.php';
include_once '../config/database.php';

if (empty($_GET['product_id'])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "معرّف المنتج مطلوب"
    ]);
    exit;
}

try {
    $sql = "SELECT p.product_id, p.name, p.description, p.price, p.size, p.color, p.image, p.stock,
                   s.store_id, s.store_name, s.description AS store_description,
                   c.category_id, c.category_name
            FROM products p
            JOIN stores s     ON p.store_id    = s.store_id
            JOIN categories c ON p.category_id = c.category_id
            WHERE p.product_id = ?";

    $stmt = $conn->prepare($sql);
    $stmt->execute([$_GET['product_id']]);
    $product = $stmt->fetch();

    if ($product) {
        echo json_encode([
            "success" => true,
            "product" => $product
        ]);
    } else {
        http_response_code(404);
        echo json_encode([
            "success" => false,
            "message" => "المنتج غير موجود"
        ]);
    }

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ]);
}

?>