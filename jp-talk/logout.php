<?php
session_start();
unset($_SESSION['jp_talk_verified']);
header('Location: verify.php');
