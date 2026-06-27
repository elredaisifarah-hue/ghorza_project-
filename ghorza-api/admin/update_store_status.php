<?php

include_once '../config/headers.php';
include_once '../config/database.php';

$data = json_decode(file_get_contents("php://input"), true);

if (empty($data['store_id']) || empty($data['status'])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "معرّف المتجر والحالة مطلوبان"
    ]);
    exit;
}

$allowed = ['pending', 'approved', 'rejected'];
if (!in_array($data['status'], $allowed)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "حالة غير صالحة"
    ]);
    exit;
}

try {
    $stmt = $conn->prepare("UPDATE stores SET status = ? WHERE store_id = ?");
    $stmt->execute([$data['status'], $data['store_id']]);

    if ($stmt->rowCount() > 0) {
        echo json_encode([
            "success" => true,
            "message" => "تم تحديث حالة المتجر بنجاح"
        ]);
    } else {
        http_response_code(404);
        echo json_encode([
            "success" => false,
            "message" => "المتجر غير موجود أو الحالة لم تتغيّر"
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