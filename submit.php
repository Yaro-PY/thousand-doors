<?php
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Метод не дозволений');
}

$category = substr(trim($_POST['category'] ?? ''), 0, 50);
$name     = substr(trim($_POST['name']     ?? ''), 0, 100);
$ageRaw   = trim($_POST['age'] ?? '');
$email    = substr(trim($_POST['email']    ?? ''), 0, 100);

if (
    !$category ||
    mb_strlen($name) < 2 ||
    !preg_match('/^[1-9]\d?$/', $ageRaw) ||
    !filter_var($email, FILTER_VALIDATE_EMAIL)
) {
    exit('Невірні дані');
}

$age = (int)$ageRaw;

$file = __DIR__ . '/submissions.csv';

if (!file_exists($file)) {
    file_put_contents($file, "Дата,Категорія,Імʼя,Вік,Email\n", FILE_APPEND);
}

$line = [
    date('Y-m-d H:i:s'),
    $category,
    str_replace('"','""',$name),
    $age,
    $email
];
$csv = '"' . implode('","', $line) . '"' . "\n";

file_put_contents($file, $csv, FILE_APPEND | LOCK_EX);

header('Location: thank-you.html');
exit;
?>