<?php
declare(strict_types=1);
require_once '/home/shagal/mail-api/session_init.php';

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
<link rel="stylesheet" href="css/quill.snow.css">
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
  .tabs { display: flex; gap: 4px; margin-top: 4px; }
  .tab-btn { flex: 1; padding: 6px 10px; font-size: 0.85rem; border: 1px solid #888; background: transparent; color: inherit; cursor: pointer; border-radius: 6px 6px 0 0; opacity: 0.6; }
  .tab-btn.active { opacity: 1; font-weight: 600; background: #2563eb22; border-bottom: 2px solid #2563eb; }
  #htmlSource { margin-top: 0; border-top-left-radius: 0; }
  .preview-label { font-weight: 600; font-size: 0.85rem; margin-top: 10px; opacity: 0.7; }
  #htmlPreview { border: 1px solid #888; border-radius: 6px; padding: 8px; min-height: 80px; margin-top: 4px; overflow: auto; }
  #quillEditor { min-height: 160px; background: transparent; }
  .ql-toolbar.ql-snow { border-top-left-radius: 6px; border-top-right-radius: 6px; }
  .ql-container.ql-snow { border-bottom-left-radius: 6px; border-bottom-right-radius: 6px; min-height: 160px; font-size: 1rem; }
  @media (prefers-color-scheme: dark) {
    .ql-toolbar.ql-snow, .ql-container.ql-snow { border-color: #555; }
    .ql-toolbar.ql-snow { background: #2a2a2a; }
    .ql-container.ql-snow .ql-editor { background: #1e1e1e; color: #eee; }
    .ql-snow .ql-stroke { stroke: #ccc; }
    .ql-snow .ql-fill { fill: #ccc; }
    .ql-snow .ql-picker { color: #ccc; }
    .ql-snow .ql-picker-options { background: #2a2a2a; }
  }
  .file-list { margin-top: 6px; display: flex; flex-direction: column; gap: 4px; }
  .file-item { display: flex; justify-content: space-between; align-items: center; background: #8881; border: 1px solid #8884; border-radius: 6px; padding: 6px 10px; font-size: 0.85rem; }
  .file-item .file-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .file-item .file-size { opacity: 0.6; margin-left: 8px; flex-shrink: 0; }
  .file-item button.remove-btn { background: none; border: none; color: #dc2626; cursor: pointer; font-size: 1.1rem; padding: 0 4px; margin: 0; }
  .secondary-btn { margin-top: 8px; padding: 8px 14px; font-size: 0.85rem; border: 1px solid #888; background: transparent; color: inherit; border-radius: 6px; cursor: pointer; }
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
    <label>내용</label>
    <div class="tabs">
      <button type="button" class="tab-btn active" id="tabText" data-mode="text">일반 텍스트</button>
      <button type="button" class="tab-btn" id="tabHtml" data-mode="html">HTML</button>
    </div>
    <div id="textModeWrap">
      <div id="quillEditor"></div>
      <label id="asTableLabel" style="display:flex; align-items:center; gap:6px; font-weight:normal;">
        <input type="checkbox" id="asTable" style="width:auto; margin:0;">
        표 형식으로 보내기 (엑셀에서 복사한 내용을 표로 변환해서 발송)
      </label>
    </div>
    <div id="htmlModeWrap" style="display:none;">
      <textarea id="htmlSource" placeholder="<p>여기에 HTML 태그를 직접 작성하세요</p>"></textarea>
      <div class="preview-label">미리보기</div>
      <div id="htmlPreview"></div>
    </div>
    <label>첨부파일 (총 20MB까지)</label>
    <div class="file-list" id="fileList"></div>
    <button type="button" class="secondary-btn" id="addFileBtn">+ 파일 추가</button>
    <input type="file" id="fileInput" multiple style="display:none">
    <button type="submit" id="sendBtn">보내기</button>
    <div class="msg" id="msg"></div>
  </form>

  <div class="downloads">
    PC 발송 스크립트 (로그인된 브라우저에서만 다운로드 가능):
    <br>
    <a href="download.php?file=ps1">send-mail.ps1 (PowerShell)</a>
    <a href="download.php?file=ps1-launcher">run-send-mail-ps1.bat (ps1 실행 정책 우회용, 같은 폴더에 넣고 더블클릭)</a>
    <a href="download.php?file=sh">send-mail.sh (bash/curl)</a>
    <a href="download.php?file=bat">send-mail.bat (cmd)</a>
  </div>

<script src="js/quill.js"></script>
<script>
// config.php에서 매 요청마다 서버가 직접 값을 채워넣음 (소스에 키를 하드코딩하지 않음 — 공개 저장소에 커밋돼도 안전)
const API_KEY = <?= json_encode(API_KEY) ?>;

const form = document.getElementById('mailForm');
const msg = document.getElementById('msg');
const sendBtn = document.getElementById('sendBtn');

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// 탭/줄바꿈으로 구분된 텍스트(엑셀 복사 결과)를 HTML 표로 변환
function textToHtmlTable(text) {
  const rows = text.replace(/\r\n/g, '\n').split('\n');
  while (rows.length && rows[rows.length - 1] === '') rows.pop();
  let html = '<table style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">';
  for (const row of rows) {
    html += '<tr>';
    for (const cell of row.split('\t')) {
      html += `<td style="border:1px solid #ccc;padding:4px 8px;">${escapeHtml(cell)}</td>`;
    }
    html += '</tr>';
  }
  html += '</table>';
  return html;
}

let bodyMode = 'text';
const htmlSource = document.getElementById('htmlSource');
const textModeWrap = document.getElementById('textModeWrap');
const htmlModeWrap = document.getElementById('htmlModeWrap');
const htmlPreview = document.getElementById('htmlPreview');
const tabText = document.getElementById('tabText');
const tabHtml = document.getElementById('tabHtml');

const quill = new Quill('#quillEditor', {
  theme: 'snow',
  placeholder: '내용을 입력하세요...',
  modules: {
    toolbar: [
      ['bold', 'italic', 'underline', 'strike'],
      [{ color: [] }, { background: [] }],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link', 'blockquote'],
      ['clean'],
    ],
  },
});

// 엑셀 등에서 복사한 내용은 항상 서식 없는 텍스트로만 붙여넣음 (탭 구조 보존 -> 표 변환이 정확히 동작)
quill.root.addEventListener('paste', (e) => {
  e.preventDefault();
  e.stopPropagation();
  const text = (e.clipboardData || window.clipboardData).getData('text/plain');
  const range = quill.getSelection(true);
  quill.insertText(range.index, text, 'user');
  quill.setSelection(range.index + text.length, 0, 'user');
}, true);

function setBodyMode(mode) {
  bodyMode = mode;
  tabText.classList.toggle('active', mode === 'text');
  tabHtml.classList.toggle('active', mode === 'html');
  textModeWrap.style.display = mode === 'text' ? 'block' : 'none';
  htmlModeWrap.style.display = mode === 'html' ? 'block' : 'none';
  if (mode === 'html') {
    updateHtmlPreview();
  }
}

function updateHtmlPreview() {
  htmlPreview.innerHTML = htmlSource.value;
}

tabText.addEventListener('click', () => setBodyMode('text'));
tabHtml.addEventListener('click', () => setBodyMode('html'));
htmlSource.addEventListener('input', () => {
  if (bodyMode === 'html') {
    updateHtmlPreview();
  }
});

// 첨부파일: 고를 때마다 기존 선택을 덮어쓰지 않고 계속 누적
let stagedFiles = [];
const fileInput = document.getElementById('fileInput');
const addFileBtn = document.getElementById('addFileBtn');
const fileList = document.getElementById('fileList');

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function renderFileList() {
  fileList.innerHTML = '';
  stagedFiles.forEach((file, i) => {
    const item = document.createElement('div');
    item.className = 'file-item';
    item.innerHTML = `
      <span class="file-name">${file.name}</span>
      <span class="file-size">${formatSize(file.size)}</span>
      <button type="button" class="remove-btn" data-index="${i}">×</button>
    `;
    fileList.appendChild(item);
  });
}

addFileBtn.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', () => {
  stagedFiles.push(...fileInput.files);
  fileInput.value = ''; // 같은 파일을 다시 골라도 change가 또 발생하도록 초기화
  renderFileList();
});

fileList.addEventListener('click', (e) => {
  const btn = e.target.closest('.remove-btn');
  if (!btn) return;
  stagedFiles.splice(Number(btn.dataset.index), 1);
  renderFileList();
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  msg.className = 'msg';
  msg.textContent = '';
  sendBtn.disabled = true;
  sendBtn.textContent = '보내는 중...';

  try {
    const asTable = document.getElementById('asTable').checked;
    let outBody;

    if (bodyMode === 'text') {
      if (quill.getText().trim() === '') {
        throw new Error('내용을 입력하세요.');
      }
      outBody = asTable ? textToHtmlTable(quill.getText()) : quill.root.innerHTML;
    } else {
      if (htmlSource.value.trim() === '') {
        throw new Error('내용을 입력하세요.');
      }
      outBody = htmlSource.value;
    }

    const formData = new FormData();
    formData.append('api_key', API_KEY);
    formData.append('to', document.getElementById('to').value);
    formData.append('cc', document.getElementById('cc').value);
    formData.append('subject', document.getElementById('subject').value);
    formData.append('body', outBody);
    formData.append('html', '1');
    for (const file of stagedFiles) {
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
      quill.setText('');
      htmlSource.value = '';
      stagedFiles = [];
      renderFileList();
      document.getElementById('asTable').checked = false;
      setBodyMode('text');
    }
  } catch (err) {
    msg.classList.add('err');
    msg.textContent = err.message;
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = '보내기';
  }
});
</script>
</body>
</html>
