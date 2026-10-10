<?php
date_default_timezone_set('Asia/Jakarta');
$host = "localhost";
$username = "root";
$password = "Q@werty123";
$db_name = "test";
$mysqli = new mysqli($host, $username, $password, $db_name);
if(mysqli_connect_errno()) {
echo "Error: Could not connect to database.";
exit;
}
?>