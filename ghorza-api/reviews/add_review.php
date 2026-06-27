<?php

include_once '../config/headers.php';
include_once '../config/database.php';

$data = json_decode(file_get_contents("php://input"), true);

// التحقق من الحقول
if (empty($data['product_id']) || empty($data['user_id']) || empty($data['rating'])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "المنتج والمستخدم والتقييم مطلوبة"
    ]);
    exit;
}

// التحقق من أن التقييم بين 1 و 5
if ($data['rating'] < 1 || $data['rating'] > 5) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "التقييم يجب أن يكون بين 1 و 5"
    ]);
    exit;
}

try {
    $sql = "INSERT INTO reviews (product_id, user_id, rating, comment)
            VALUES (?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->execute([
        $data['product_id'],
        $data['user_id'],
        $data['rating'],
        $data['comment'] ?? null
    ]);

    http_response_code(201);
    echo json_encode([
        "success"   => true,
        "message"   => "تم إضافة تقييمك بنجاح",
        "review_id" => $conn->lastInsertId()
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ]);
}
?>