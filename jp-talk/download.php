<?php
session_start();

if (empty($_SESSION['jp_talk_verified'])) {
    header('Location: verify.php');
    exit;
}

$apps = [
    'jp-talk' => [
        'file' => '/home/shagal/www/protected/jp-talk-study.apk',
        'download_name' => 'jp-talk-study.apk',
    ],
    'bible-app' => [
        'file' => '/home/shagal/www/protected/bible-app.apk',
        'download_name' => 'my_bible.apk',
    ],
];

$email = trim($_POST['email'] ?? '');
$appId = $_POST['app'] ?? '';

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !filter_var($email, FILTER_VALIDATE_EMAIL) || !isset($apps[$appId])) {
    header('Location: index.php?err=email');
    exit;
}

$app = $apps[$appId];
$path = $app['file'];
if (!is_file($path)) {
    http_response_code(404);
    echo 'File not found';
    exit;
}

$logEntry = [
    'app' => $appId,
    'email' => $email,
    'ip' => $_SERVER['REMOTE_ADDR'] ?? '',
    'time' => date('c'),
    'user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? '',
];
$logLine = json_encode($logEntry) . "\n";
file_put_contents('/home/shagal/www/otp-data/downloads.log', $logLine, FILE_APPEND | LOCK_EX);
@chmod('/home/shagal/www/otp-data/downloads.log', 0666);

header('Content-Type: application/vnd.android.package-archive');
header('Content-Disposition: attachment; filename="' . $app['download_name'] . '"');
header('Content-Length: ' . filesize($path));
header('X-Content-Type-Options: nosniff');
readfile($path);
