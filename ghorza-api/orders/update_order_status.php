<?php

include_once '../config/headers.php';
include_once '../config/database.php';

$data = json_decode(file_get_contents("php://input"), true);

if (empty($data['order_id']) || empty($data['status'])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "رقم الطلب والحالة مطلوبان"
    ]);
    exit;
}

$allowed = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];
if (!in_array($data['status'], $allowed)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "حالة غير صالحة"
    ]);
    exit;
}

try {
    $stmt = $conn->prepare("UPDATE orders SET status = ? WHERE order_id = ?");
    $stmt->execute([$data['status'], $data['order_id']]);

    if ($stmt->rowCount() > 0) {
        echo json_encode([
            "success" => true,
            "message" => "تم تحديث حالة الطلب بنجاح"
        ]);
    } else {
        http_response_code(404);
        echo json_encode([
            "success" => false,
            "message" => "الطلب غير موجود أو الحالة لم تتغيّر"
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