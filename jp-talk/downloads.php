<?php
session_start();

if (empty($_SESSION['jp_talk_verified'])) {
    header('Location: verify.php');
    exit;
}

$appNames = [
    'jp-talk' => 'jp-talk study',
    'bible-app' => '말씀 앱',
];

$logPath = '/home/shagal/www/otp-data/downloads.log';
$rows = [];
if (is_file($logPath)) {
    $lines = file($logPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        $entry = json_decode($line, true);
        if (is_array($entry)) {
            $rows[] = $entry;
        }
    }
}
$rows = array_reverse($rows);
?>
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>다운로드 기록</title>
<style>
  :root { color-scheme: light dark; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;
    max-width: 720px;
    margin: 40px auto;
    padding: 0 20px;
    color: #222;
    background: #fafafa;
  }
  @media (prefers-color-scheme: dark) {
    body { color: #eee; background: #1a1a1a; }
    table { background: #262626 !important; }
    th { background: #303030 !important; }
    td, th { border-color: #3a3a3a !important; }
  }
  h1 { font-size: 1.3rem; }
  .count { color: #777; font-size: 0.9rem; margin-bottom: 16px; }
  table {
    width: 100%;
    border-collapse: collapse;
    background: #fff;
    border-radius: 10px;
    overflow: hidden;
    font-size: 0.9rem;
  }
  th, td {
    padding: 10px 12px;
    border-bottom: 1px solid #eee;
    text-align: left;
    word-break: break-all;
  }
  th {
    background: #f0f0f0;
    font-weight: 600;
  }
  tr:last-child td { border-bottom: none; }
  .empty { color: #888; padding: 20px 0; }
  .back { display: inline-block; margin-top: 20px; font-size: 0.85rem; color: #999; text-decoration: none; }
  .ua { max-width: 220px; font-size: 0.78rem; color: #888; }
</style>
</head>
<body>
  <h1>다운로드 기록</h1>
  <div class="count">총 <?= count($rows) ?>건</div>
  <?php if (!$rows): ?>
    <div class="empty">아직 다운로드 기록이 없습니다.</div>
  <?php else: ?>
    <table>
      <thead>
        <tr><th>일시</th><th>앱</th><th>이메일</th><th>IP</th><th>User-Agent</th></tr>
      </thead>
      <tbody>
        <?php foreach ($rows as $r): ?>
        <tr>
          <td><?= htmlspecialchars($r['time'] ?? '') ?></td>
          <td><?= htmlspecialchars($appNames[$r['app'] ?? 'jp-talk'] ?? ($r['app'] ?? '-')) ?></td>
          <td><?= htmlspecialchars($r['email'] ?? '') ?></td>
          <td><?= htmlspecialchars($r['ip'] ?? '') ?></td>
          <td class="ua"><?= htmlspecialchars($r['user_agent'] ?? '') ?></td>
        </tr>
        <?php endforeach; ?>
      </tbody>
    </table>
  <?php endif; ?>
  <a class="back" href="index.php">&larr; 다운로드 페이지로</a>
</body>
</html>
