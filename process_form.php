<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "kkk";
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Ошибка подключения: " . $conn->connect_error);
}
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = htmlspecialchars($_POST['username']); // Защита от XSS-атак
    $email = htmlspecialchars($_POST['email']); // Защита от XSS-атак
    $message = htmlspecialchars($_POST['message']); // Защита от XSS-атак
    $stmt = $conn->prepare("INSERT INTO messages (username, email, message) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $username, $email, $message);
    if ($stmt->execute()) {
        echo "Данные успешно добавлены в базу данных";
    } else {
        echo "Ошибка при выполнении запроса к базе данных";
    }
    $stmt->close();
} else {
    echo "Ошибка: Неверный метод отправки формы.";
}
$conn->close();
?>