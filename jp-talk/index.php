<?php
session_start();

if (empty($_SESSION['jp_talk_verified'])) {
    header('Location: verify.php');
    exit;
}

$apps = [
    'jp-talk' => [
        'icon' => '🗾',
        'name' => 'jp-talk study',
        'tagline' => '일본어 회화 학습 앱 (디버그 빌드)',
        'file' => '/home/shagal/www/protected/jp-talk-study.apk',
        'download_name' => 'jp-talk-study.apk',
        'build' => '2026-07-30 (레벨별 진도고정·고급난이도 재정의·화면이탈 시 음성인식/AI요청 취소 버그 수정)',
    ],
    'bible-app' => [
        'icon' => '📖',
        'name' => '말씀 앱',
        'tagline' => '오프라인 성경 + 찬송가 앱 (디버그 빌드)',
        'file' => '/home/shagal/www/protected/bible-app.apk',
        'download_name' => 'my_bible.apk',
        'build' => '2026-08-03 (영어/일본어 TTS 낭독 + 성경 언어 선택, 구약/신약·장 목록 다국어 표시)',
    ],
];
?>
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>앱 다운로드</title>
<style>
  :root {
    color-scheme: light dark;
  }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;
    max-width: 480px;
    margin: 60px auto;
    padding: 0 24px;
    text-align: center;
    color: #222;
    background: #fafafa;
  }
  @media (prefers-color-scheme: dark) {
    body { color: #eee; background: #1a1a1a; }
    .card { background: #262626 !important; border-color: #3a3a3a !important; }
    .meta { color: #aaa !important; }
  }
  .card {
    background: #fff;
    border: 1px solid #e0e0e0;
    border-radius: 16px;
    padding: 32px 24px;
    margin-bottom: 24px;
  }
  h1 {
    font-size: 1.4rem;
    margin: 0 0 8px;
  }
  p.tagline {
    color: #666;
    margin: 0 0 24px;
    font-size: 0.95rem;
  }
  .icon {
    font-size: 48px;
    margin-bottom: 12px;
  }
  input[type=email] {
    width: 100%;
    box-sizing: border-box;
    font-size: 1rem;
    padding: 12px;
    border-radius: 8px;
    border: 1px solid #ccc;
    margin-bottom: 10px;
  }
  button.download {
    display: block;
    width: 100%;
    background: #d9312e;
    color: #fff;
    text-decoration: none;
    font-weight: 600;
    padding: 14px 20px;
    border-radius: 10px;
    font-size: 1.05rem;
    border: none;
    cursor: pointer;
  }
  button.download:active {
    opacity: 0.85;
  }
  .meta {
    margin-top: 16px;
    font-size: 0.85rem;
    color: #777;
  }
  .notice {
    margin-top: 28px;
    font-size: 0.85rem;
    color: #888;
    line-height: 1.6;
    text-align: left;
    background: rgba(0,0,0,0.03);
    border-radius: 10px;
    padding: 14px 16px;
  }
  .logout {
    display: block;
    margin-top: 8px;
    font-size: 0.8rem;
    color: #999;
    text-decoration: none;
  }
</style>
</head>
<body>
  <?php if (($_GET['err'] ?? '') === 'email'): ?>
    <div style="color:#c62828;font-weight:600;font-size:0.85rem;margin-bottom:16px;">올바른 이메일 주소를 입력해주세요.</div>
  <?php endif; ?>
  <?php foreach ($apps as $appId => $app):
    $exists = is_file($app['file']);
    $sizeMb = $exists ? round(filesize($app['file']) / 1024 / 1024, 1) : null;
  ?>
  <div class="card">
    <div class="icon"><?= $app['icon'] ?></div>
    <h1><?= htmlspecialchars($app['name']) ?></h1>
    <p class="tagline"><?= htmlspecialchars($app['tagline']) ?></p>
    <?php if ($exists): ?>
    <form method="post" action="download.php">
      <input type="hidden" name="app" value="<?= htmlspecialchars($appId) ?>">
      <input type="email" name="email" placeholder="이메일 주소" required>
      <button type="submit" class="download">APK 다운로드 (약 <?= $sizeMb ?>MB)</button>
    </form>
    <div class="meta">빌드일: <?= htmlspecialchars($app['build']) ?></div>
    <?php else: ?>
    <div class="meta">아직 업로드된 빌드가 없습니다.</div>
    <?php endif; ?>
  </div>
  <?php endforeach; ?>
  <div class="notice">
    설치 전 안드로이드에서 "출처를 알 수 없는 앱 설치"를 허용해야 할 수 있습니다.<br>
    설정 &gt; 보안 (또는 앱 설치 시 뜨는 안내) &gt; 이 브라우저(또는 파일 관리자) 허용
  </div>
  <a class="logout" href="downloads.php">다운로드 기록 보기</a>
  <a class="logout" href="logout.php">잠그기 (로그아웃)</a>
</body>
</html>
