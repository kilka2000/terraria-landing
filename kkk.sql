-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Хост: 127.0.0.1:3306
-- Время создания: Апр 08 2024 г., 08:12
-- Версия сервера: 8.0.30
-- Версия PHP: 8.0.22

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- База данных: `kkk`
--

-- --------------------------------------------------------

--
-- Структура таблицы `messages`
--

CREATE TABLE `messages` (
  `id` int NOT NULL,
  `username` varchar(50) NOT NULL,
  `email` varchar(50) NOT NULL,
  `message` varchar(255) CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3;

--
-- Дамп данных таблицы `messages`
--

INSERT INTO `messages` (`id`, `username`, `email`, `message`, `created_at`) VALUES
(1, 'qqqq', 'qqqqq@eee', 'qwdqwedwe', '2024-04-07 12:39:46'),
(2, '44444', 'eekdkkdk@sdffsdf', 'zddgsdf', '2024-04-07 12:42:45'),
(3, 'eeee', 'eeeeeee@ee', 'zddgsdf', '2024-04-07 13:38:48'),
(4, 'muild', 'eeeeeee@ee', 'zddgsdf', '2024-04-07 13:39:45'),
(5, 'muilsjusjs', 'eeeeeee@ee', 'zddgsdf', '2024-04-07 13:40:05'),
(6, 'muilsjusjs', 'eeeeeee@ee', 'zddgsdf', '2024-04-07 13:46:47'),
(7, '2www', 'ssss@ssss', 'sdassdasd', '2024-04-07 13:49:48'),
(8, 'ццццц', 'ццццц', 'цццццц', '2024-04-07 13:51:41'),
(9, 'в', 'ddddd@gmail.com', 'в', '2024-04-07 13:55:36'),
(10, 'sss', 'ss@gmail.com', 'sdcdcadvv', '2024-04-07 16:02:07'),
(11, 'ааааs', 'dddd@mail.ru', 'efvewfvqefveffvqefevfeve', '2024-04-07 16:05:33'),
(12, 'eee', 'вамммаммм@двлвв.вв', 'ычфыфыфчыфчыычыччы', '2024-04-07 16:33:47'),
(13, 'wwww', 'kjjkjjjj@gg.kk', 'ssdfadfsdfsd', '2024-04-07 18:18:30'),
(14, 'ыыыы', 'ыыыыы@gh.jj', 'wweweweweewew', '2024-04-07 18:38:10'),
(15, 'ыы', 'ффффф@ееынеы.л', 'фффф', '2024-04-07 18:44:22'),
(16, 'ууууу', 'dkkdkdkdk@dk.dldl', 'sddadssdasdf', '2024-04-07 19:46:12'),
(17, 'dfdfdfdf', 'dddd@ffff.lk', 'sdfdf', '2024-04-07 19:47:20');

--
-- Индексы сохранённых таблиц
--

--
-- Индексы таблицы `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT для сохранённых таблиц
--

--
-- AUTO_INCREMENT для таблицы `messages`
--
ALTER TABLE `messages`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
