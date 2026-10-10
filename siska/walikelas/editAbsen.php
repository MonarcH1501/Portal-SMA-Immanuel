<link rel="stylesheet" type="text/css" href="../loader.css">
<?php
include "../conn.php";
$no = $_POST['no'];
$tanggal=$_POST['tanggal'];
$guru=$_POST['guru'];
$siswa=$_POST['siswa'];
$absen=$_POST['absen'];
$keterangan=$_POST['keterangan'];
$tapel = $tapel_global;
$N = count($siswa);
for($i=0; $i < $N; $i++)
{
	$result = mysqli_query($connect,"UPDATE tb_presensi SET absen='$absen[$i]', keterangan='$keterangan[$i]' where no='$no[$i]'");
	$result2 = mysqli_query($connect,"UPDATE tb_absen SET absen='$absen[$i]', keterangan='$keterangan[$i]' where no='$no[$i]'");	
}
mysqli_close($connect);
?>
<br><br><br><br><br><br><br><br><h1>Data Berhasil Disimpan</h1>		
<div class="loader2">Loading...</div>
<span id="counter" hidden>0.5</span>
<script type="text/javascript">
 function countdown() {
    var i = document.getElementById('counter');
    i.innerHTML = parseInt(i.innerHTML)-1;
 if (parseInt(i.innerHTML)<=0) {
  window.location='index.php';
  window.close();
 }
}
setInterval(function(){ countdown(); },1000);
</script>