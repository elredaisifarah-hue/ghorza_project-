<?php

include_once '../config/database.php';

try {
    $stmt = $conn->query("SELECT admin_id, password FROM admin");
    $admins = $stmt->fetchAll();

    $updated = 0;
    foreach ($admins as $admin) {
        if (strpos($admin['password'], '$2y$') !== 0) {
            $hashed = password_hash($admin['password'], PASSWORD_DEFAULT);
            $update = $conn->prepare("UPDATE admin SET password = ? WHERE admin_id = ?");
            $update->execute([$hashed, $admin['admin_id']]);
            $updated++;
        }
    }

    echo json_encode([
        "success" => true,
        "message" => "تم تشفير كلمة مرور الأدمن",
        "updated" => $updated
    ], JSON_UNESCAPED_UNICODE);

} catch (PDOException $e) {
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
?>