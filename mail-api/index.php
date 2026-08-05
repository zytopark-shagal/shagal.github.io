<?php
declare(strict_types=1);
session_start();

if (empty($_SESSION['mail_api_verified'])) {
    header('Location: login.php');
    exit;
}

require_once '/home/shagal/mail-api/config.php';
?>
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>메일 발송</title>
<style>
  :root { color-scheme: light dark; }
  body { font-family: -apple-system, "Malgun Gothic", sans-serif; max-width: 560px; margin: 40px auto; padding: 0 16px; }
  h1 { font-size: 1.3rem; display: flex; justify-content: space-between; align-items: center; }
  h1 a { font-size: 0.8rem; font-weight: normal; color: inherit; opacity: 0.6; }
  label { display: block; margin-top: 14px; font-weight: 600; font-size: 0.9rem; }
  input, textarea { width: 100%; box-sizing: border-box; padding: 8px; margin-top: 4px; font-size: 1rem; border: 1px solid #888; border-radius: 6px; background: transparent; color: inherit; }
  textarea { min-height: 160px; resize: vertical; }
  button { margin-top: 18px; padding: 10px 20px; font-size: 1rem; border: none; border-radius: 6px; background: #2563eb; color: white; cursor: pointer; }
  button:disabled { opacity: 0.5; cursor: default; }
  .msg { margin-top: 14px; padding: 10px; border-radius: 6px; font-size: 0.9rem; display: none; }
  .msg.ok { background: #16a34a22; border: 1px solid #16a34a; display: block; }
  .msg.err { background: #dc262622; border: 1px solid #dc2626; display: block; }
  .row { display: flex; gap: 12px; }
  .row > div { flex: 1; }
  .downloads { margin-top: 28px; padding-top: 14px; border-top: 1px solid #8884; font-size: 0.85rem; }
  .downloads a { margin-right: 14px; }
</style>
</head>
<body>
  <h1>메일 발송 <a href="logout.php">로그아웃</a></h1>
  <form id="mailForm">
    <div class="row">
      <div>
        <label>받는 사람 (쉼표로 여러 명)
          <input type="text" id="to" required placeholder="a@example.com, b@example.com">
        </label>
      </div>
      <div>
        <label>참조(CC, 선택)
          <input type="text" id="cc" placeholder="c@example.com">
        </label>
      </div>
    </div>
    <label>제목
      <input type="text" id="subject" required>
    </label>
    <label>내용
      <textarea id="body" required></textarea>
    </label>
    <label>첨부파일 (여러 개 선택 가능, 총 20MB까지)
      <input type="file" id="attachments" multiple>
    </label>
    <button type="submit" id="sendBtn">보내기</button>
    <div class="msg" id="msg"></div>
  </form>

  <div class="downloads">
    PC 발송 스크립트 (로그인된 브라우저에서만 다운로드 가능):
    <br>
    <a href="download.php?file=ps1">send-mail.ps1 (PowerShell)</a>
    <a href="download.php?file=sh">send-mail.sh (bash/curl)</a>
  </div>

<script>
// config.php에서 매 요청마다 서버가 직접 값을 채워넣음 (소스에 키를 하드코딩하지 않음 — 공개 저장소에 커밋돼도 안전)
const API_KEY = <?= json_encode(API_KEY) ?>;

const form = document.getElementById('mailForm');
const msg = document.getElementById('msg');
const sendBtn = document.getElementById('sendBtn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  msg.className = 'msg';
  msg.textContent = '';
  sendBtn.disabled = true;
  sendBtn.textContent = '보내는 중...';

  try {
    const formData = new FormData();
    formData.append('api_key', API_KEY);
    formData.append('to', document.getElementById('to').value);
    formData.append('cc', document.getElementById('cc').value);
    formData.append('subject', document.getElementById('subject').value);
    formData.append('body', document.getElementById('body').value);
    const files = document.getElementById('attachments').files;
    for (const file of files) {
      formData.append('attachments[]', file, file.name);
    }

    const res = await fetch('send.php', {
      method: 'POST',
      body: formData
    });
    const data = await res.json();
    msg.classList.add(data.success ? 'ok' : 'err');
    msg.textContent = data.message;
    if (data.success) {
      document.getElementById('subject').value = '';
      document.getElementById('body').value = '';
      document.getElementById('attachments').value = '';
    }
  } catch (err) {
    msg.classList.add('err');
    msg.textContent = '네트워크 오류: ' + err.message;
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = '보내기';
  }
});
</script>
</body>
</html>
