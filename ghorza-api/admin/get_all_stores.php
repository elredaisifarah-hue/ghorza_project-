<?php

include_once '../config/headers.php';
include_once '../config/database.php';

try {
    $sql = "SELECT s.store_id, s.store_name, s.vendor_email,
                   s.description, s.status, s.created_at,
                   COUNT(p.product_id) AS product_count
            FROM stores s
            LEFT JOIN products p ON s.store_id = p.store_id
            GROUP BY s.store_id
            ORDER BY s.created_at DESC";

    $stmt = $conn->query($sql);
    $stores = $stmt->fetchAll();

    echo json_encode([
        "success" => true,
        "count"   => count($stores),
        "stores"  => $stores
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ]);
}
?>