<?php
//index.php
include ("conn.php");
// VARIABEL ini akan memastikan bahwa inputan user tidak mengandung ciri ciri tindakan SQL Injection
$user = mysqli_real_escape_string($mysqli, $_POST["username"]);
$password = md5(mysqli_real_escape_string($mysqli, $_POST["password"]));
$tahunpelajaran = $_POST["tahunpelajaran"];
$peran = mysqli_real_escape_string($mysqli, $_POST["peran"]);
$direktori = $peran."/index.php";
$cekLogin = mysqli_query($mysqli,"SELECT * FROM `tb_user` WHERE username='$user'");
if(mysqli_num_rows($cekLogin) == 1) {
	$dataLogin = mysqli_fetch_array($cekLogin);
		$username = $dataLogin["username"];
		$kodekelas = $dataLogin["kodekelas"];
		$tahunpelajaran = $dataLogin["tahunpelajaran"];
		$status = "login";
		$hakakses = $dataLogin["hakakses"];
	if($dataLogin["hakakses"] === $peran and $dataLogin["password"] === $password and $tahunpelajaran != 0) {
		$_SESSION["username"] = $username;
		$_SESSION["kodekelas"] = $kodekelas;
		$_SESSION["tahunpelajaran"] = $tahunpelajaran;
		$_SESSION["status"] = $status;
		$_SESSION["hakakses"] = $hakakses;
	?>   
<link rel="stylesheet" type="text/css" href="loader.css">
<br><br><br><br><br><br><br><br><h1>Berhasil, mohon tunggu sebentar...</h1>		
<div class="loader2">Loading...</div>
<span id="counter" hidden>4</span>
<script type="text/javascript">
 function countdown() {
    var i = document.getElementById('counter');
    i.innerHTML = parseInt(i.innerHTML)-1;
 if (parseInt(i.innerHTML)<=0) {
  window.location='<?php echo $direktori;?>';
  window.close();
 	
 }
}
setInterval(function(){ countdown(); },1000);
</script>
<?php
	} else {
?>
<script>
alert("Gagal Login...\n1. Pastikan username dan password sudah sesuai.\n2. Pastikan tahun pelajaran dan peran telah dipilih.")
window.location='index.php';
</script>	
<?php
	} 
}
?>