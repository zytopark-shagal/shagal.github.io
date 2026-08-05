<?php
declare(strict_types=1);
require_once '/home/shagal/mail-api/session_init.php';

require_once '/home/shagal/mail-api/email_otp.php';

if (!empty($_SESSION['enroll_gate_passed'])) {
    header('Location: otp-enroll.php');
    exit;
}

$step = $_SESSION['enroll_gate_email'] ?? '' ? 'code' : 'email';
$error = '';
$notice = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = (string)($_POST['action'] ?? '');

    if ($action === 'request_code') {
        $email = trim((string)($_POST['email'] ?? ''));
        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || !eo_is_allowed($email)) {
            $error = '허용되지 않은 이메일입니다.';
            $step = 'email';
        } else {
            $sendError = null;
            if (eo_send_code($email, $sendError)) {
                $_SESSION['enroll_gate_email'] = $email;
                $notice = "{$email} 주소로 인증코드를 보냈습니다. 메일함을 확인하세요.";
                $step = 'code';
            } else {
                $error = $sendError ?? '인증코드 발송에 실패했습니다.';
                $step = 'email';
            }
        }
    } elseif ($action === 'verify_code') {
        $email = (string)($_SESSION['enroll_gate_email'] ?? '');
        $code = (string)($_POST['code'] ?? '');
        if ($email === '') {
            $error = '이메일 요청을 먼저 진행하세요.';
            $step = 'email';
        } else {
            $verifyError = null;
            if (eo_verify_code($email, $code, $verifyError)) {
                $_SESSION['enroll_gate_passed'] = true;
                unset($_SESSION['enroll_gate_email']);
                header('Location: otp-enroll.php');
                exit;
            }
            $error = $verifyError ?? '인증에 실패했습니다.';
            $step = 'code';
        }
    } elseif ($action === 'restart') {
        unset($_SESSION['enroll_gate_email']);
        $step = 'email';
    }
}
?>
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>mail-api - 등록 페이지 접근 확인</title>
<style>
  :root { color-scheme: light dark; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;
    max-width: 420px;
    margin: 80px auto;
    padding: 0 24px;
    color: #222;
    background: #fafafa;
  }
  @media (prefers-color-scheme: dark) {
    body { color: #eee; background: #1a1a1a; }
    .card { background: #262626 !important; border-color: #3a3a3a !important; }
  }
  .card {
    background: #fff;
    border: 1px solid #e0e0e0;
    border-radius: 16px;
    padding: 32px 24px;
    text-align: center;
  }
  h1 { font-size: 1.2rem; margin: 0 0 20px; }
  input[type=text], input[type=email] {
    width: 100%;
    box-sizing: border-box;
    font-size: 1.1rem;
    text-align: center;
    padding: 12px;
    border-radius: 8px;
    border: 1px solid #ccc;
    margin-bottom: 12px;
  }
  input[name=code] { letter-spacing: 6px; }
  button {
    width: 100%;
    background: #2563eb;
    color: #fff;
    border: none;
    font-weight: 600;
    padding: 12px;
    border-radius: 10px;
    font-size: 1rem;
    cursor: pointer;
  }
  .link-btn { background: none; color: #2563eb; margin-top: 10px; font-weight: normal; text-decoration: underline; }
  .msg-err { color: #c62828; font-weight: 600; margin-bottom: 12px; font-size: 0.9rem; }
  .msg-ok { color: #1a7f37; font-weight: 600; margin-bottom: 12px; font-size: 0.9rem; }
</style>
</head>
<body>
  <div class="card">
    <?php if ($step === 'code'): ?>
      <h1>메일로 받은 인증코드 입력</h1>
      <?php if ($notice): ?><div class="msg-ok"><?= htmlspecialchars($notice) ?></div><?php endif; ?>
      <?php if ($error): ?><div class="msg-err"><?= htmlspecialchars($error) ?></div><?php endif; ?>
      <form method="post">
        <input type="hidden" name="action" value="verify_code">
        <input type="text" name="code" inputmode="numeric" pattern="[0-9]*" maxlength="6" placeholder="6자리 코드" required autofocus>
        <button type="submit">확인</button>
      </form>
      <form method="post">
        <input type="hidden" name="action" value="restart">
        <button type="submit" class="link-btn">다른 이메일로 다시 시작</button>
      </form>
    <?php else: ?>
      <h1>등록 페이지 접근을 위해<br>이메일 인증이 필요합니다</h1>
      <?php if ($error): ?><div class="msg-err"><?= htmlspecialchars($error) ?></div><?php endif; ?>
      <form method="post">
        <input type="hidden" name="action" value="request_code">
        <input type="email" name="email" placeholder="이메일 주소" required autofocus>
        <button type="submit">인증코드 받기</button>
      </form>
    <?php endif; ?>
  </div>
</body>
</html>
