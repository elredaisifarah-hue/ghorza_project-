<?php

include_once '../config/headers.php';
include_once '../config/database.php';

$data = json_decode(file_get_contents("php://input"), true);

if (empty($data['category_id'])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "معرّف التصنيف مطلوب"
    ]);
    exit;
}

try {
    $stmt = $conn->prepare("DELETE FROM categories WHERE category_id = ?");
    $stmt->execute([$data['category_id']]);

    if ($stmt->rowCount() > 0) {
        echo json_encode([
            "success" => true,
            "message" => "تم حذف التصنيف بنجاح"
        ]);
    } else {
        http_response_code(404);
        echo json_encode([
            "success" => false,
            "message" => "التصنيف غير موجود"
        ]);
    }

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "تعذّر حذف التصنيف، قد يكون فيه منتجات مرتبطة به"
    ]);
}
?>