<?php

include_once '../config/headers.php';
include_once '../config/database.php';

try {
    $stats = [];

    $stats['stores_total']    = $conn->query("SELECT COUNT(*) FROM stores")->fetchColumn();
    $stats['stores_pending']  = $conn->query("SELECT COUNT(*) FROM stores WHERE status = 'pending'")->fetchColumn();
    $stats['stores_approved'] = $conn->query("SELECT COUNT(*) FROM stores WHERE status = 'approved'")->fetchColumn();
    $stats['products']        = $conn->query("SELECT COUNT(*) FROM products")->fetchColumn();
    $stats['users']           = $conn->query("SELECT COUNT(*) FROM users")->fetchColumn();
    $stats['orders']          = $conn->query("SELECT COUNT(*) FROM orders")->fetchColumn();
    $stats['revenue']         = $conn->query("SELECT COALESCE(SUM(total_price), 0) FROM orders")->fetchColumn();

    echo json_encode([
        "success" => true,
        "stats"   => $stats
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ]);
}
?>