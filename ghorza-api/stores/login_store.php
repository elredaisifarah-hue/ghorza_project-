<?php

include_once '../config/headers.php';
include_once '../config/database.php';

$data = json_decode(file_get_contents("php://input"), true);

if (empty($data['email']) || empty($data['password'])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "الرجاء إدخال الإيميل وكلمة المرور"
    ]);
    exit;
}

try {
    $stmt = $conn->prepare(
        "SELECT store_id, store_name, vendor_email, password, status
         FROM stores WHERE vendor_email = ?"
    );
    $stmt->execute([$data['email']]);
    $store = $stmt->fetch();

    if ($store && password_verify($data['password'], $store['password'])) {

        if ($store['status'] !== 'approved') {
            http_response_code(403);
            echo json_encode([
                "success" => false,
                "message" => "متجرك قيد المراجعة من الإدارة"
            ]);
            exit;
        }

        unset($store['password']);
        echo json_encode([
            "success" => true,
            "message" => "تم تسجيل الدخول بنجاح",
            "store"   => $store
        ]);
    } else {
        http_response_code(401);
        echo json_encode([
            "success" => false,
            "message" => "الإيميل أو كلمة المرور غير صحيحة"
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