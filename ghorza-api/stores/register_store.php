<?php

include_once '../config/headers.php';
include_once '../config/database.php';

$data = json_decode(file_get_contents("php://input"), true);

if (
    empty($data['store_name']) ||
    empty($data['vendor_email']) ||
    empty($data['password'])
) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "الرجاء تعبئة اسم المتجر والإيميل وكلمة المرور"
    ]);
    exit;
}

try {
    $check = $conn->prepare("SELECT store_id FROM stores WHERE vendor_email = ?");
    $check->execute([$data['vendor_email']]);
    if ($check->rowCount() > 0) {
        http_response_code(409);
        echo json_encode([
            "success" => false,
            "message" => "هذا الإيميل مستخدم بالفعل"
        ]);
        exit;
    }

    $hashed = password_hash($data['password'], PASSWORD_DEFAULT);

    $sql = "INSERT INTO stores (store_name, description, vendor_email, password, status)
            VALUES (?, ?, ?, ?, 'pending')";
    $stmt = $conn->prepare($sql);
    $stmt->execute([
        $data['store_name'],
        $data['description'] ?? null,
        $data['vendor_email'],
        $hashed
    ]);

    http_response_code(201);
    echo json_encode([
        "success"  => true,
        "message"  => "تم تسجيل متجرك بنجاح! سيتم مراجعته من الإدارة قريباً",
        "store_id" => $conn->lastInsertId()
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ]);
}
?>