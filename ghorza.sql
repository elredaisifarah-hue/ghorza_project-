-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: 21 يونيو 2026 الساعة 14:41
-- إصدار الخادم: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `ghorza`
--

-- --------------------------------------------------------

--
-- بنية الجدول `admin`
--

CREATE TABLE `admin` (
  `admin_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- إرجاع أو استيراد بيانات الجدول `admin`
--

INSERT INTO `admin` (`admin_id`, `name`, `email`, `password`) VALUES
(1, 'مدير المنصة', 'admin@ghorza.ps', '$2y$10$f0yQCm69bsd7MJ8a/Q48FeF3.Biwyz9dh7NRrRJaRo2yxgd0sKYi6');

-- --------------------------------------------------------

--
-- بنية الجدول `categories`
--

CREATE TABLE `categories` (
  `category_id` int(11) NOT NULL,
  `category_name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- إرجاع أو استيراد بيانات الجدول `categories`
--

INSERT INTO `categories` (`category_id`, `category_name`) VALUES
(5, 'أحذية'),
(3, 'إكسسوارات'),
(4, 'شنط'),
(2, 'ملابس رجالية'),
(1, 'ملابس نسائية');

-- --------------------------------------------------------

--
-- بنية الجدول `orders`
--

CREATE TABLE `orders` (
  `order_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `order_date` datetime DEFAULT current_timestamp(),
  `total_price` decimal(10,2) NOT NULL,
  `status` enum('pending','paid','shipped','delivered','cancelled') DEFAULT 'pending'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- إرجاع أو استيراد بيانات الجدول `orders`
--

INSERT INTO `orders` (`order_id`, `user_id`, `order_date`, `total_price`, `status`) VALUES
(1, 1, '2026-05-31 22:00:24', 1350.00, 'paid'),
(2, 1, '2026-05-31 22:00:36', 850.00, 'cancelled'),
(3, 1, '2026-05-31 22:01:57', 300.00, 'pending'),
(4, 1, '2026-06-01 22:50:47', 1200.00, 'pending'),
(5, 1, '2026-06-01 23:22:36', 320.00, 'delivered'),
(6, 2, '2026-06-03 15:11:11', 850.00, 'paid'),
(7, 2, '2026-06-04 17:10:49', 520.00, 'paid'),
(8, 2, '2026-06-04 17:11:44', 850.00, 'shipped'),
(9, 2, '2026-06-04 17:28:03', 200.00, 'pending'),
(10, 2, '2026-06-04 17:34:42', 620.00, 'shipped'),
(11, 2, '2026-06-04 17:35:38', 420.00, 'shipped'),
(12, 2, '2026-06-04 19:57:29', 850.00, 'pending');

-- --------------------------------------------------------

--
-- بنية الجدول `order_details`
--

CREATE TABLE `order_details` (
  `detail_id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `store_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `price` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- إرجاع أو استيراد بيانات الجدول `order_details`
--

INSERT INTO `order_details` (`detail_id`, `order_id`, `product_id`, `store_id`, `quantity`, `price`) VALUES
(1, 1, 4, 2, 1, 300.00),
(2, 1, 1, 1, 1, 850.00),
(3, 1, 3, 2, 1, 200.00),
(4, 2, 1, 1, 1, 850.00),
(5, 3, 4, 2, 1, 300.00),
(6, 4, 4, 2, 4, 300.00),
(7, 5, 2, 1, 1, 120.00),
(8, 5, 3, 2, 1, 200.00),
(9, 6, 1, 1, 1, 850.00),
(10, 7, 5, 3, 2, 100.00),
(11, 7, 3, 2, 1, 200.00),
(12, 7, 2, 1, 1, 120.00),
(13, 8, 1, 1, 1, 850.00),
(14, 9, 3, 2, 1, 200.00),
(15, 10, 4, 2, 1, 300.00),
(16, 10, 3, 2, 1, 200.00),
(17, 10, 2, 1, 1, 120.00),
(18, 11, 4, 2, 1, 300.00),
(19, 11, 2, 1, 1, 120.00),
(20, 12, 1, 1, 1, 850.00);

-- --------------------------------------------------------

--
-- بنية الجدول `products`
--

CREATE TABLE `products` (
  `product_id` int(11) NOT NULL,
  `store_id` int(11) NOT NULL,
  `category_id` int(11) NOT NULL,
  `name` varchar(200) NOT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `size` varchar(50) DEFAULT NULL,
  `color` varchar(50) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `stock` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- إرجاع أو استيراد بيانات الجدول `products`
--

INSERT INTO `products` (`product_id`, `store_id`, `category_id`, `name`, `description`, `price`, `size`, `color`, `image`, `stock`, `created_at`) VALUES
(1, 1, 1, 'ثوب فلسطيني مطرز', NULL, 850.00, 'M', 'أسود', 'https://store.inash.org/wp-content/uploads/2023/09/IMG_7509-scaled.jpg', 10, '2026-05-29 18:06:20'),
(2, 1, 3, 'كوفية فلسطينية', NULL, 120.00, '', 'أبيض', 'https://www.palestine-globalmarket.com/cdn/shop/files/2_61926a0b-f08f-4fb9-b152-f3d6530b30ad.jpg?v=1762342179&width=600', 50, '2026-05-29 18:06:20'),
(3, 2, 4, 'شنطة قماش مطرزة', NULL, 200.00, '', 'بيج', 'https://i0.wp.com/assaliyacenter.com/wp-content/uploads/2025/07/24036.jpg?fit=1024%2C1024&ssl=1?v=1753100172', 15, '2026-05-29 18:06:20'),
(4, 2, 2, 'قميص رجالي بتطريز', NULL, 300.00, 'L', 'كحلي', 'https://cdn.salla.sa/xomJQU6yKR4fGQLho9QdhaYEXnikWS6D9N6y4IKq.png', 8, '2026-05-29 18:06:20'),
(5, 3, 3, 'كوفية فلسطينية', NULL, 100.00, 'للكل', 'أبيض ولأحمر', 'https://m.media-amazon.com/images/I/61JunbC8KgL._AC_SY500_.jpg', 2, '2026-06-04 13:56:06');

-- --------------------------------------------------------

--
-- بنية الجدول `reviews`
--

CREATE TABLE `reviews` (
  `review_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `rating` int(11) NOT NULL,
  `comment` text DEFAULT NULL,
  `review_date` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- إرجاع أو استيراد بيانات الجدول `reviews`
--

INSERT INTO `reviews` (`review_id`, `product_id`, `user_id`, `rating`, `comment`, `review_date`) VALUES
(1, 3, 2, 3, '', '2026-06-12 13:37:37'),
(2, 5, 2, 4, '', '2026-06-12 13:42:36'),
(3, 4, 2, 3, '', '2026-06-12 13:42:57'),
(4, 3, 2, 1, '', '2026-06-12 13:43:04'),
(5, 2, 2, 5, '', '2026-06-12 13:43:09'),
(6, 1, 2, 2, '', '2026-06-12 13:43:17');

-- --------------------------------------------------------

--
-- بنية الجدول `stores`
--

CREATE TABLE `stores` (
  `store_id` int(11) NOT NULL,
  `store_name` varchar(150) NOT NULL,
  `logo` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `vendor_email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `status` enum('pending','approved','rejected') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- إرجاع أو استيراد بيانات الجدول `stores`
--

INSERT INTO `stores` (`store_id`, `store_name`, `logo`, `description`, `vendor_email`, `password`, `status`, `created_at`) VALUES
(1, 'تطريز فلسطين', NULL, 'منتجات مطرزة يدوياً بالطابع الفلسطيني', 'store1@ghorza.ps', '$2y$10$Yk.uQAZMxIcvI2vx.Rl2iexfylYnYEtsAUhYe7U9uA.7uBabErGh.', 'approved', '2026-05-29 18:01:31'),
(2, 'غزل القدس', NULL, 'ملابس وإكسسوارات مستوحاة من التراث', 'store2@ghorza.ps', '$2y$10$x1EVl42QTpKKlzw9QTS9kOb9NxcyVvzVI5930CeM5XobKgQs31qvy', 'approved', '2026-05-29 18:01:31'),
(3, 'الكوفية', NULL, 'متجر لبيع الملابس', 'store3@ghorza.ps', '$2y$10$gG5sb3tvxpg8oiNJRLmUkOL46szLfaO9O4ZC7DrTGnI76tSA1fNCO', 'approved', '2026-06-04 13:53:08');

-- --------------------------------------------------------

--
-- بنية الجدول `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- إرجاع أو استيراد بيانات الجدول `users`
--

INSERT INTO `users` (`user_id`, `name`, `email`, `password`, `phone`, `address`, `created_at`) VALUES
(1, 'سارة أحمد', 'sara@example.com', 'temp_password', '01012345678', 'القاهرة، مصر', '2026-05-29 18:04:06'),
(2, 'أسامة', 'osama0597850956@gmail.com', '$2y$10$C1EjKacPqr9QPTuiTT8Yzeioz24qxGJp26eBT2doy4TQ8TIzm9LOa', '0590000000', 'غزة', '2026-06-01 20:48:07');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admin`
--
ALTER TABLE `admin`
  ADD PRIMARY KEY (`admin_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`category_id`),
  ADD UNIQUE KEY `category_name` (`category_name`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`order_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `order_details`
--
ALTER TABLE `order_details`
  ADD PRIMARY KEY (`detail_id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `store_id` (`store_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`product_id`),
  ADD KEY `store_id` (`store_id`),
  ADD KEY `category_id` (`category_id`);

--
-- Indexes for table `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`review_id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `stores`
--
ALTER TABLE `stores`
  ADD PRIMARY KEY (`store_id`),
  ADD UNIQUE KEY `vendor_email` (`vendor_email`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admin`
--
ALTER TABLE `admin`
  MODIFY `admin_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `category_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `order_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `order_details`
--
ALTER TABLE `order_details`
  MODIFY `detail_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `product_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `reviews`
--
ALTER TABLE `reviews`
  MODIFY `review_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `stores`
--
ALTER TABLE `stores`
  MODIFY `store_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- قيود الجداول المُلقاة.
--

--
-- قيود الجداول `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE;

--
-- قيود الجداول `order_details`
--
ALTER TABLE `order_details`
  ADD CONSTRAINT `order_details_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_details_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`),
  ADD CONSTRAINT `order_details_ibfk_3` FOREIGN KEY (`store_id`) REFERENCES `stores` (`store_id`);

--
-- قيود الجداول `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_1` FOREIGN KEY (`store_id`) REFERENCES `stores` (`store_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `products_ibfk_2` FOREIGN KEY (`category_id`) REFERENCES `categories` (`category_id`);

--
-- قيود الجداول `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
