<?php

include_once '../config/headers.php';
include_once '../config/database.php';

$data = json_decode(file_get_contents("php://input"), true);

// التحقق من الحقول المطلوبة
if (empty($data['name']) || empty($data['email']) || empty($data['password'])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "الرجاء تعبئة الاسم والبريد الإلكتروني وكلمة المرور"
    ]);
    exit;
}

// التحقق من صحة البريد الإلكتروني
if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "صيغة البريد الإلكتروني غير صحيحة"
    ]);
    exit;
}

// التحقق من قوة كلمة المرور
if (strlen($data['password']) < 6) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "كلمة المرور يجب أن تكون 6 أحرف على الأقل"
    ]);
    exit;
}

try {
    // التحقق من أن البريد غير مستخدم
    $check = $conn->prepare("SELECT user_id FROM users WHERE email = ?");
    $check->execute([$data['email']]);
    if ($check->rowCount() > 0) {
        http_response_code(409);
        echo json_encode([
            "success" => false,
            "message" => "هذا البريد الإلكتروني مستخدم بالفعل"
        ]);
        exit;
    }

    // تشفير كلمة المرور وإنشاء الحساب
    $hashed = password_hash($data['password'], PASSWORD_DEFAULT);

    $sql = "INSERT INTO users (name, email, password, phone, address)
            VALUES (?, ?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->execute([
        $data['name'],
        $data['email'],
        $hashed,
        $data['phone']   ?? null,
        $data['address'] ?? null
    ]);

    $userId = $conn->lastInsertId();

    http_response_code(201);
    echo json_encode([
        "success" => true,
        "message" => "تم إنشاء الحساب بنجاح",
        "user" => [
            "user_id" => $userId,
            "name"    => $data['name'],
            "email"   => $data['email']
        ]
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "حدث خطأ أثناء إنشاء الحساب: " . $e->getMessage()
    ]);
}
?>