<?php
session_start();
include 'config.php';

// Cek login siswa
if(!isset($_SESSION['user']) || $_SESSION['user']['role'] != 'siswa'){
    echo "Akses ditolak! Hanya siswa yang bisa mengakses dashboard. - dashboard_siswa.php:7";
    exit;
}

$siswa = $_SESSION['user']['username'];
?>

<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Dashboard Siswa</title>
<style>
body { font-family: Arial; background: #fff8b0; margin:0; padding:0; }
header { background: #2e7d32; color:white; padding:15px; text-align:center; }
.container { max-width: 800px; margin:30px auto; padding:20px; }
a { display: inline-block; margin:10px 0; padding:10px 15px; background:#2e8b57; color:white; text-decoration:none; border-radius:5px; }
a:hover { background:#276747; }
</style>
</head>
<body>
<header>
<h1>Selamat Datang, Siswa <?php echo $siswa; ?>!</h1>
</header>
<div class="container">
<h2>Menu Dashboard</h2>
<a href="tambah_materi.php">Lihat Materi</a>
<a href="logout.php">Logout</a>
</div>
</body>
</html>
