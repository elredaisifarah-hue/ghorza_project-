<?php

include_once '../config/headers.php';
include_once '../config/database.php';

if (empty($_GET['user_id'])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "معرّف المستخدم مطلوب"
    ]);
    exit;
}

try {
    $stmt = $conn->prepare(
        "SELECT order_id, order_date, total_price, status
         FROM orders WHERE user_id = ? ORDER BY order_date DESC"
    );
    $stmt->execute([$_GET['user_id']]);
    $orders = $stmt->fetchAll();

    $detailStmt = $conn->prepare(
        "SELECT od.quantity, od.price,
                p.name AS product_name, p.image,
                s.store_name
         FROM order_details od
         JOIN products p ON od.product_id = p.product_id
         JOIN stores s   ON od.store_id   = s.store_id
         WHERE od.order_id = ?"
    );

    foreach ($orders as &$order) {
        $detailStmt->execute([$order['order_id']]);
        $order['items'] = $detailStmt->fetchAll();
    }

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