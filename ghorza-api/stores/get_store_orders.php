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
    $sql = "SELECT od.detail_id, od.order_id, od.quantity, od.price,
                   p.name AS product_name,
                   o.order_date, o.status,
                   u.name AS customer_name, u.phone AS customer_phone,
                   u.address AS customer_address
            FROM order_details od
            JOIN orders o    ON od.order_id   = o.order_id
            JOIN products p  ON od.product_id = p.product_id
            JOIN users u     ON o.user_id     = u.user_id
            WHERE od.store_id = ?
            ORDER BY o.order_date DESC";

    $stmt = $conn->prepare($sql);
    $stmt->execute([$_GET['store_id']]);
    $orders = $stmt->fetchAll();

    echo json_encode([
        "success" => true,
        "count"   => count($orders),
        "orders"  => $orders
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ]);
}
?>