<?php

include_once '../config/headers.php';
include_once '../config/database.php';

if (empty($_GET['store_id'])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "معرّف المتجر مطلوب"
    ]);
    exit;
}

try {
    $stmt = $conn->prepare(
        "SELECT store_id, store_name, logo, description, status
         FROM stores WHERE store_id = ? AND status = 'approved'"
    );
    $stmt->execute([$_GET['store_id']]);
    $store = $stmt->fetch();

    if (!$store) {
        http_response_code(404);
        echo json_encode([
            "success" => false,
            "message" => "المتجر غير موجود"
        ]);
        exit;
    }

    $productsStmt = $conn->prepare(
        "SELECT p.product_id, p.name, p.price, p.size, p.color, p.image, p.stock,
                c.category_id, c.category_name
         FROM products p
         JOIN categories c ON p.category_id = c.category_id
         WHERE p.store_id = ?
         ORDER BY p.created_at DESC"
    );
    $productsStmt->execute([$_GET['store_id']]);
    $products = $productsStmt->fetchAll();

    echo json_encode([
        "success"  => true,
        "store"    => $store,
        "products" => $products
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ]);
}

?>