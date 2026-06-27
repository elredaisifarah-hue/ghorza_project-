<?php

include_once '../config/headers.php';
include_once '../config/database.php';

try {
    $sql = "SELECT p.product_id, p.name, p.price, p.size, p.color, p.image, p.stock,
                   s.store_id, s.store_name,
                   c.category_id, c.category_name,
                   (SELECT ROUND(AVG(r.rating), 1) FROM reviews r WHERE r.product_id = p.product_id) AS avg_rating,
                   (SELECT COUNT(*) FROM reviews r WHERE r.product_id = p.product_id) AS review_count
            FROM products p
            JOIN stores s     ON p.store_id    = s.store_id
            JOIN categories c ON p.category_id = c.category_id
            WHERE s.status = 'approved'";

    $params = [];

    if (!empty($_GET['category_id'])) {
        $sql .= " AND p.category_id = ?";
        $params[] = $_GET['category_id'];
    }
    if (!empty($_GET['store_id'])) {
        $sql .= " AND p.store_id = ?";
        $params[] = $_GET['store_id'];
    }
    if (!empty($_GET['color'])) {
        $sql .= " AND p.color = ?";
        $params[] = $_GET['color'];
    }
    if (!empty($_GET['size'])) {
        $sql .= " AND p.size = ?";
        $params[] = $_GET['size'];
    }
    if (!empty($_GET['min_price'])) {
        $sql .= " AND p.price >= ?";
        $params[] = $_GET['min_price'];
    }
    if (!empty($_GET['max_price'])) {
        $sql .= " AND p.price <= ?";
        $params[] = $_GET['max_price'];
    }
    if (!empty($_GET['search'])) {
        $sql .= " AND p.name LIKE ?";
        $params[] = "%" . $_GET['search'] . "%";
    }

    $sql .= " ORDER BY p.created_at DESC";

    $stmt = $conn->prepare($sql);
    $stmt->execute($params);
    $products = $stmt->fetchAll();

    echo json_encode([
        "success"  => true,
        "count"    => count($products),
        "products" => $products
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "خطأ: " . $e->getMessage()
    ]);
}

?>