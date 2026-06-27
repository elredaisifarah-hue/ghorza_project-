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
        "SELECT admin_id, name, email, password FROM admin WHERE email = ?"
    );
    $stmt->execute([$data['email']]);
    $admin = $stmt->fetch();

    if ($admin && password_verify($data['password'], $admin['password'])) {
        unset($admin['password']);
        echo json_encode([
            "success" => true,
            "message" => "تم تسجيل الدخول بنجاح",
            "admin"   => $admin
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