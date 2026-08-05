<?php
require_once '/home/shagal/mail-api/session_init.php';
require_once '/home/shagal/www/otp-data/totp.php';

$appId = 'mail-api';
$data = otp_load($appId);

if (!$data || empty($data['confirmed'])) {
    header('Location: otp-enroll.php');
    exit;
}

if (!empty($_SESSION['mail_api_verified'])) {
    header('Location: index.php');
    exit;
}

$error = '';
$now = time();
$lockedUntil = $_SESSION['mail_api_locked_until'] ?? 0;

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['code'])) {
    if ($now < $lockedUntil) {
        $error = '시도 횟수를 초과했습니다. ' . ($lockedUntil - $now) . '초 후 다시 시도해주세요.';
    } elseif (totp_verify($data['secret'], $_POST['code'])) {
        $_SESSION['mail_api_verified'] = true;
        $_SESSION['otp_attempts'] = 0;
        header('Location: index.php');
        exit;
    } else {
        $_SESSION['otp_attempts'] = ($_SESSION['otp_attempts'] ?? 0) + 1;
        if ($_SESSION['otp_attempts'] >= 5) {
            $_SESSION['mail_api_locked_until'] = $now + 60;
            $_SESSION['otp_attempts'] = 0;
            $error = '시도 횟수를 초과했습니다. 60초 후 다시 시도해주세요.';
        } else {
            $error = '코드가 일치하지 않습니다. (' . $_SESSION['otp_attempts'] . '/5)';
        }
    }
}
?>
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>mail-api - OTP 확인</title>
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
  .icon { font-size: 40px; margin-bottom: 8px; }
  h1 { font-size: 1.25rem; margin: 0 0 20px; }
  input[type=text] {
    width: 100%;
    box-sizing: border-box;
    font-size: 1.3rem;
    letter-spacing: 6px;
    text-align: center;
    padding: 12px;
    border-radius: 8px;
    border: 1px solid #ccc;
    margin-bottom: 12px;
  }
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
  .msg-err { color: #c62828; font-weight: 600; margin-bottom: 12px; font-size: 0.9rem; }
</style>
</head>
<body>
  <div class="card">
    <div class="icon">🔒</div>
    <h1>OTP 코드 입력</h1>
    <?php if ($error): ?>
      <div class="msg-err"><?= htmlspecialchars($error) ?></div>
    <?php endif; ?>
    <form method="post">
      <input type="text" name="code" inputmode="numeric" pattern="[0-9]*" maxlength="6" placeholder="6자리 코드" required autofocus>
      <button type="submit">확인</button>
    </form>
  </div>
</body>
</html>
