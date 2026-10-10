<?php
date_default_timezone_set('Asia/Jakarta');
$host = "localhost";
$username = "root";
$password = "Q@werty123";
$db_name = "absen";
$mysqli = new mysqli($host, $username, $password, $db_name);
$conn = new mysqli($host, $username, $password, $db_name);
$connect = mysqli_connect($host, $username, $password, $db_name);
if(mysqli_connect_errno()) {
echo "Error: Could not connect to database.";
}
try {
$dbo = new PDO('mysql:host=localhost;dbname='.$db_name, $username, $password);
} catch (PDOException $e) {
print "Error!: " . $e->getMessage() . "<br/>";
die();
}
//
$cekTapel = mysqli_query($mysqli,"SELECT * FROM `tb_tapel` WHERE status='1'");
$dataTapel = mysqli_fetch_array($cekTapel);
$tapel_global = $dataTapel["tapel"];

//
$bulan_ini=date('n');
if($bulan_ini<=6){
	$semester = "Genap";
}else{
	$semester = "Ganjil";
}
session_start();
?>