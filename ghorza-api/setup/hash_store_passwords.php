<?php

include_once '../config/database.php';

try {
    // جلب كل المتاجر
    $stmt = $conn->query("SELECT store_id, password FROM stores");
    $stores = $stmt->fetchAll();

    $updated = 0;
    foreach ($stores as $store) {
        // لو كلمة المرور مش مشفّرة (نطمئن إنها ما تبدأ بـ $2y$ علامة bcrypt)
        if (strpos($store['password'], '$2y$') !== 0) {
            $hashed = password_hash($store['password'], PASSWORD_DEFAULT);
            $update = $conn->prepare("UPDATE stores SET password = ? WHERE store_id = ?");
            $update->execute([$hashed, $store['store_id']]);
            $updated++;
        }
    }

    echo json_encode([
        "success" => true,
        "message" => "تم تشفير كلمات المرور",
        "updated" => $updated
    ], JSON_UNESCAPED_UNICODE);

} catch (PDOException $e) {
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
?>