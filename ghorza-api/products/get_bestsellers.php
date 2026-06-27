<?php

include_once '../config/headers.php';
include_once '../config/database.php';

try {
    $sql = "SELECT p.product_id, p.name, p.price, p.image,
                   s.store_name,
                   c.category_name,
                   COALESCE(SUM(od.quantity), 0) AS total_sold
            FROM products p
            JOIN stores s     ON p.store_id    = s.store_id
            JOIN categories c ON p.category_id = c.category_id
            LEFT JOIN order_details od ON p.product_id = od.product_id
            WHERE s.status = 'approved'
            GROUP BY p.product_id, p.name, p.price, p.image, s.store_name, c.category_name
            ORDER BY total_sold DESC, p.product_id DESC
            LIMIT 8";

    $stmt = $conn->prepare($sql);
    $stmt->execute();
    $products = $stmt->fetchAll();

    echo json_encode([
        "success"  => true,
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