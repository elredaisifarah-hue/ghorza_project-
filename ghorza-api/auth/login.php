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
    $stmt = $conn->prepare("SELECT user_id, name, email, password FROM users WHERE email = ?");
    $stmt->execute([$data['email']]);
    $user = $stmt->fetch();

    if ($user && password_verify($data['password'], $user['password'])) {
        unset($user['password']);

        echo json_encode([
            "success" => true,
            "message" => "تم تسجيل الدخول بنجاح",
            "user"    => $user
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