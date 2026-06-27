<?php

include_once '../config/headers.php';
include_once '../config/database.php';

if (empty($_GET['product_id'])) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "معرّف المنتج مطلوب"
    ]);
    exit;
}

try {
    // جلب التقييمات مع اسم صاحب كل تقييم
    $sql = "SELECT r.review_id, r.rating, r.comment, r.review_date,
                   u.name AS user_name
            FROM reviews r
            JOIN users u ON r.user_id = u.user_id
            WHERE r.product_id = ?
            ORDER BY r.review_date DESC";

    $stmt = $conn->prepare($sql);
    $stmt->execute([$_GET['product_id']]);
    $reviews = $stmt->fetchAll();

    // حساب المتوسط والعدد
    $count = count($reviews);
    $average = 0;
    if ($count > 0) {
        $sum = 0;
        foreach ($reviews as $r) {
            $sum += $r['rating'];
        }
        $average = round($sum / $count, 1);
    }

    echo json_encode([
        "success" => true,
        "reviews" => $reviews,
        "average" => $average,
        "count"   => $count
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ]);
}
?>