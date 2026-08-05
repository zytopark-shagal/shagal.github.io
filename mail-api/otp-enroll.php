<?php
require_once '/home/shagal/mail-api/session_init.php';
if (empty($_SESSION['enroll_gate_passed'])) {
    header('Location: enroll-gate.php');
    exit;
}

require_once '/home/shagal/www/otp-data/totp.php';

$appId = 'mail-api';
$issuer = 'shagal-server';
$accountLabel = 'mail-api';

$message = '';
$error = '';
$data = otp_load($appId);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['confirm_code']) && $data && empty($data['confirmed'])) {
        if (totp_verify($data['secret'], $_POST['confirm_code'])) {
            $data['confirmed'] = true;
            $data['confirmed_at'] = date('c');
            otp_save($appId, $data);
            $message = '등록이 완료되었습니다. 이제부터 접근 시 Authenticator의 6자리 코드를 입력해야 합니다.';
        } else {
            $error = '코드가 일치하지 않습니다. Authenticator 앱의 현재 코드를 다시 확인해주세요.';
        }
    } elseif (isset($_POST['reset_code']) && $data && !empty($data['confirmed'])) {
        if (totp_verify($data['secret'], $_POST['reset_code'])) {
            @unlink(otp_data_path($appId));
            $data = null;
            $message = '등록이 초기화되었습니다. 아래 새 QR코드로 다시 등록해주세요.';
        } else {
            $error = '현재 코드가 일치하지 않아 초기화할 수 없습니다.';
        }
    }
}

if (!$data) {
    $data = [
        'secret' => totp_generate_secret(),
        'confirmed' => false,
        'created_at' => date('c'),
    ];
    otp_save($appId, $data);
}

$confirmed = !empty($data['confirmed']);
$otpauthUri = sprintf(
    'otpauth://totp/%s:%s?secret=%s&issuer=%s&digits=6&period=30',
    rawurlencode($issuer),
    rawurlencode($accountLabel),
    $data['secret'],
    rawurlencode($issuer)
);
?>
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>mail-api - OTP 등록</title>
<script src="js/qrcode.js"></script>
<style>
  :root { color-scheme: light dark; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;
    max-width: 460px;
    margin: 60px auto;
    padding: 0 24px;
    color: #222;
    background: #fafafa;
  }
  @media (prefers-color-scheme: dark) {
    body { color: #eee; background: #1a1a1a; }
    .card { background: #262626 !important; border-color: #3a3a3a !important; }
    .muted { color: #aaa !important; }
    #qrcode { background: #fff; padding: 8px; display: inline-block; border-radius: 8px; }
  }
  .card {
    background: #fff;
    border: 1px solid #e0e0e0;
    border-radius: 16px;
    padding: 28px 24px;
    text-align: center;
  }
  h1 { font-size: 1.3rem; margin: 0 0 4px; }
  p.tagline { color: #666; margin: 0 0 20px; font-size: 0.9rem; }
  #qrcode { margin: 16px auto; }
  .secret-box {
    font-family: ui-monospace, "SF Mono", Consolas, monospace;
    background: rgba(0,0,0,0.05);
    border-radius: 8px;
    padding: 10px 12px;
    font-size: 1.05rem;
    letter-spacing: 1px;
    word-break: break-all;
    margin: 12px 0;
  }
  input[type=text] {
    width: 100%;
    box-sizing: border-box;
    font-size: 1.2rem;
    letter-spacing: 4px;
    text-align: center;
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #ccc;
    margin-bottom: 10px;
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
  .msg-ok { color: #1a7f37; font-weight: 600; margin-bottom: 12px; }
  .msg-err { color: #c62828; font-weight: 600; margin-bottom: 12px; }
  .muted { color: #777; font-size: 0.85rem; margin-top: 16px; line-height: 1.6; }
  details { margin-top: 20px; text-align: left; }
  summary { cursor: pointer; color: #777; font-size: 0.85rem; }
</style>
</head>
<body>
  <div class="card">
    <h1>mail-api</h1>
    <p class="tagline">메일 발송 페이지 보호용 OTP 등록</p>

    <?php if ($message): ?>
      <div class="msg-ok"><?= htmlspecialchars($message) ?></div>
    <?php endif; ?>
    <?php if ($error): ?>
      <div class="msg-err"><?= htmlspecialchars($error) ?></div>
    <?php endif; ?>

    <?php if (!$confirmed): ?>
      <div id="qrcode"></div>
      <p class="muted">Google Authenticator (또는 다른 OTP 앱)으로 위 QR코드를 스캔하세요.</p>
      <details>
        <summary>QR코드를 스캔할 수 없나요? 수동 입력 키 보기</summary>
        <div class="secret-box"><?= htmlspecialchars($data['secret']) ?></div>
        <p class="muted">계정: <?= htmlspecialchars($issuer . ':' . $accountLabel) ?> / 시간 기반(TOTP) / 6자리 / 30초</p>
      </details>

      <form method="post" style="margin-top:20px;">
        <input type="text" name="confirm_code" inputmode="numeric" pattern="[0-9]*" maxlength="6" placeholder="앱에 표시된 6자리 코드 입력" required autofocus>
        <button type="submit">등록 확인</button>
      </form>
    <?php else: ?>
      <p>이미 OTP 등록이 완료되어 있습니다.</p>
      <p class="muted">등록 완료 시각: <?= htmlspecialchars($data['confirmed_at'] ?? '-') ?></p>
      <p><a href="login.php">로그인 페이지로 이동</a></p>

      <details>
        <summary>등록 초기화 (재등록)</summary>
        <form method="post" style="margin-top:12px;">
          <input type="text" name="reset_code" inputmode="numeric" pattern="[0-9]*" maxlength="6" placeholder="현재 6자리 코드 입력" required>
          <button type="submit">초기화하고 다시 등록</button>
        </form>
      </details>
    <?php endif; ?>
  </div>

  <?php if (!$confirmed): ?>
  <script>
    var qr = qrcode(0, 'M');
    qr.addData(<?= json_encode($otpauthUri) ?>);
    qr.make();
    document.getElementById('qrcode').innerHTML = qr.createImgTag(5);
  </script>
  <?php endif; ?>
</body>
</html>
