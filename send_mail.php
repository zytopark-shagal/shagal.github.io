<?php
// Set response header to JSON
header('Content-Type: application/json');

// Check if request method is POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => '잘못된 요청 방식입니다.']);
    exit;
}

// Validate form data
if (empty($_POST['name']) || empty($_POST['phone']) || empty($_POST['email']) || 
    empty($_POST['subject']) || empty($_POST['message'])) {
    echo json_encode(['success' => false, 'message' => '모든 필드를 입력해주세요.']);
    exit;
}

// Sanitize form data
$name = filter_var($_POST['name'], FILTER_SANITIZE_STRING);
$phone = filter_var($_POST['phone'], FILTER_SANITIZE_STRING);
$email = filter_var($_POST['email'], FILTER_SANITIZE_EMAIL);
$subject = filter_var($_POST['subject'], FILTER_SANITIZE_STRING);
$message = filter_var($_POST['message'], FILTER_SANITIZE_STRING);

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => '유효한 이메일 주소를 입력해주세요.']);
    exit;
}

// Set recipient email
$to = "housemaestro@naver.com"; // 수신자 이메일 주소

// Create email message
$email_subject = "[문의] " . $subject;
$email_body = "이름: $name\n";
$email_body .= "연락처: $phone\n";
$email_body .= "이메일: $email\n\n";
$email_body .= "문의 내용:\n$message";

// Set headers
$headers = "From: $email\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Send email using PHP's mail function (Postfix will handle delivery)
$mail_sent = mail($to, $email_subject, $email_body, $headers);

// Check if mail was sent
if ($mail_sent) {
    echo json_encode(['success' => true, 'message' => '문의가 성공적으로 전송되었습니다.']);
} else {
    echo json_encode(['success' => false, 'message' => '문의 전송 중 오류가 발생했습니다.']);
}
?>