<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

require_once '/home/shagal/mail-api/config.php';
require_once '/home/shagal/mail-api/lib/PHPMailer/Exception.php';
require_once '/home/shagal/mail-api/lib/PHPMailer/PHPMailer.php';
require_once '/home/shagal/mail-api/lib/PHPMailer/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception as PHPMailerException;

function respond(int $httpCode, bool $success, string $message): void {
    http_response_code($httpCode);
    echo json_encode(['success' => $success, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, false, '허용되지 않은 요청 방식입니다.');
}

// Accept both JSON body and normal form-encoded POST
$input = $_POST;
$rawBody = file_get_contents('php://input');
if (empty($input) && $rawBody) {
    $decoded = json_decode($rawBody, true);
    if (is_array($decoded)) {
        $input = $decoded;
    }
}

$apiKey = (string)($input['api_key'] ?? '');
if ($apiKey === '' || !hash_equals(API_KEY, $apiKey)) {
    respond(401, false, 'API 키가 올바르지 않습니다.');
}

if (str_contains(SMTP_USERNAME, 'YOUR_GMAIL_ADDRESS') || str_contains(SMTP_APP_PASSWORD, 'YOUR_16_CHAR')) {
    respond(500, false, '서버에 SMTP 계정 정보가 아직 설정되지 않았습니다 (config.php를 확인하세요).');
}

$to      = trim((string)($input['to'] ?? ''));
$subject = trim((string)($input['subject'] ?? ''));
$body    = (string)($input['body'] ?? '');
$cc      = trim((string)($input['cc'] ?? ''));
$isHtml  = !empty($input['html']);

// 본문을 일반 텍스트 필드 대신 파일 업로드(body_file)로 보낸 클라이언트 지원
// (Windows cmd에서 콘솔 입력값을 커맨드라인 인자로 안전하게 넘기기 까다로워 send-mail.bat이 사용)
if ($body === '' && !empty($_FILES['body_file']) && $_FILES['body_file']['error'] === UPLOAD_ERR_OK) {
    $bodyFilePath = $_FILES['body_file']['tmp_name'];
    if (is_uploaded_file($bodyFilePath)) {
        $body = (string)file_get_contents($bodyFilePath);
    }
}

if ($to === '' || $subject === '' || $body === '') {
    respond(400, false, 'to, subject, body는 필수 항목입니다.');
}

$toAddresses = array_filter(array_map('trim', explode(',', $to)));
foreach ($toAddresses as $addr) {
    if (!filter_var($addr, FILTER_VALIDATE_EMAIL)) {
        respond(400, false, "유효하지 않은 수신 이메일 주소입니다: $addr");
    }
}

// Handle multiple file attachments (field name: attachments[])
$maxAttachments  = 10;
$maxTotalBytes   = 20 * 1024 * 1024; // Gmail 전체 첨부 한도(25MB)를 감안한 여유치

// Gmail이 보안상 무조건 차단하는 첨부파일 확장자 목록
// https://support.google.com/mail/answer/6590
$blockedExtensions = [
    'ade','adp','apk','appx','appxbundle','bat','cab','chm','cmd','com','cpl',
    'dll','dmg','ex','ex_','exe','hta','ins','isp','iso','jar','jse','lib',
    'lnk','mde','msc','msi','msix','msixbundle','msp','mst','nsh','pif','ps1',
    'scr','sct','shb','sys','vb','vbe','vbs','vxd','wsc','wsf','wsh',
];

$attachments = [];
if (!empty($_FILES['attachments'])) {
    $names = $_FILES['attachments']['name'];
    $fileCount = is_array($names) ? count($names) : 0;
    if ($fileCount > $maxAttachments) {
        respond(400, false, "첨부파일은 최대 {$maxAttachments}개까지 가능합니다.");
    }
    $totalBytes = 0;
    for ($i = 0; $i < $fileCount; $i++) {
        $error = $_FILES['attachments']['error'][$i];
        if ($error === UPLOAD_ERR_NO_FILE) {
            continue;
        }
        if ($error !== UPLOAD_ERR_OK) {
            respond(400, false, '첨부파일 업로드 중 오류가 발생했습니다: ' . $_FILES['attachments']['name'][$i]);
        }
        $tmpPath = $_FILES['attachments']['tmp_name'][$i];
        if (!is_uploaded_file($tmpPath)) {
            respond(400, false, '유효하지 않은 업로드 요청입니다.');
        }
        $originalName = $_FILES['attachments']['name'][$i];
        // 이중 확장자 우회(예: invoice.exe.jpg) 방지를 위해 파일명의 모든 확장자 토큰을 검사
        $nameParts = explode('.', $originalName);
        array_shift($nameParts);
        foreach ($nameParts as $part) {
            $part = strtolower($part);
            if (in_array($part, $blockedExtensions, true)) {
                respond(400, false, "Gmail에서 차단하는 첨부파일 형식(.$part)입니다: $originalName. zip으로 압축해서 다시 시도해보세요.");
            }
        }
        $totalBytes += (int)$_FILES['attachments']['size'][$i];
        if ($totalBytes > $maxTotalBytes) {
            respond(400, false, '첨부파일 총 용량은 20MB를 넘을 수 없습니다.');
        }
        $attachments[] = [
            'path' => $tmpPath,
            'name' => $_FILES['attachments']['name'][$i],
        ];
    }
}

// Simple per-day rate limit to cap damage if the API key ever leaks
$rateDir = '/home/shagal/mail-api/ratelimit';
if (!is_dir($rateDir)) {
    mkdir($rateDir, 0755, true);
}
$today = gmdate('Y-m-d');
$counterFile = "$rateDir/$today.count";
$count = @file_exists($counterFile) ? (int)file_get_contents($counterFile) : 0;
if ($count >= DAILY_LIMIT) {
    respond(429, false, '일일 발송 한도를 초과했습니다.');
}

$mail = new PHPMailer(true);
try {
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = SMTP_USERNAME;
    $mail->Password   = SMTP_APP_PASSWORD;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;
    $mail->CharSet    = 'UTF-8';

    $mail->setFrom(SMTP_USERNAME);
    foreach ($toAddresses as $addr) {
        $mail->addAddress($addr);
    }
    if ($cc !== '' && filter_var($cc, FILTER_VALIDATE_EMAIL)) {
        $mail->addCC($cc);
    }

    $mail->isHTML($isHtml);
    $mail->Subject = $subject;
    $mail->Body    = $body;

    foreach ($attachments as $att) {
        $mail->addAttachment($att['path'], $att['name']);
    }

    $mail->send();

    file_put_contents($counterFile, (string)($count + 1), LOCK_EX);

    respond(200, true, '메일이 발송되었습니다.');
} catch (PHPMailerException $e) {
    respond(502, false, '메일 발송 실패: ' . $mail->ErrorInfo);
}
