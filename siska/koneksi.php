<?php 
$servername = "localhost";
$user		= "root";
$pasword	= "Q@werty123";
$db			= "absen";

$koneksi = mysql_connect ($servername,$user, $pasword)
			or die ('gagal terkoneksi'.mysql_error());
			
$database = mysql_select_db ($db)
			or die ('gagal terhubung ke database'.mysql_error());
?>