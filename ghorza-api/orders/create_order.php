<?php

include_once '../config/headers.php';
include_once '../config/database.php';

$data = json_decode(file_get_contents("php://input"), true);

if (empty($data['user_id']) || empty($data['items']) || !is_array($data['items'])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "بيانات الطلب غير مكتملة"
    ]);
    exit;
}

try {
    $conn->beginTransaction();

    $total = 0;
    foreach ($data['items'] as $item) {
        $total += $item['price'] * $item['quantity'];
    }

    $stmt = $conn->prepare(
        "INSERT INTO orders (user_id, total_price, status) VALUES (?, ?, 'pending')"
    );
    $stmt->execute([$data['user_id'], $total]);
    $order_id = $conn->lastInsertId();

    $detail = $conn->prepare(
        "INSERT INTO order_details (order_id, product_id, store_id, quantity, price)
         VALUES (?, ?, ?, ?, ?)"
    );
    foreach ($data['items'] as $item) {
        $detail->execute([
            $order_id,
            $item['product_id'],
            $item['store_id'],
            $item['quantity'],
            $item['price']
        ]);
    }

    $conn->commit();

    http_response_code(201);
    echo json_encode([
        "success"     => true,
        "message"     => "تم إنشاء الطلب بنجاح",
        "order_id"    => $order_id,
        "total_price" => $total
    ]);

} catch (PDOException $e) {
    $conn->rollBack();
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ]);
}

?>