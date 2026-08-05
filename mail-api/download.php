<?php
declare(strict_types=1);
session_start();

if (empty($_SESSION['mail_api_verified'])) {
    header('Location: login.php');
    exit;
}

$files = [
    'ps1' => ['path' => '/home/shagal/mail-api/dist/send-mail.ps1', 'name' => 'send-mail.ps1', 'type' => 'text/plain'],
    'sh'  => ['path' => '/home/shagal/mail-api/dist/send-mail.sh',  'name' => 'send-mail.sh',  'type' => 'text/x-shellscript'],
];

$key = (string)($_GET['file'] ?? '');
if (!isset($files[$key])) {
    http_response_code(404);
    echo 'Not found';
    exit;
}

$file = $files[$key];
header('Content-Type: ' . $file['type']);
header('Content-Disposition: attachment; filename="' . $file['name'] . '"');
header('Content-Length: ' . filesize($file['path']));
readfile($file['path']);
