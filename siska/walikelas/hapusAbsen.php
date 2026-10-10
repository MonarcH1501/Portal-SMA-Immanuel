<link rel="stylesheet" type="text/css" href="../loader.css">
<?php
include "../conn.php";
	$query = "DELETE FROM tb_presensi WHERE no ='$_GET[no]'";
	mysqli_query($connect, $query);
	$query2 = "DELETE FROM tb_absen WHERE no ='$_GET[no]'";
	mysqli_query($connect, $query2)

?>
<br><br><br><br><br><br><br><br><h1>Data Berhasil Dihapus</h1>		
<div class="loader2">Loading...</div>
<span id="counter" hidden>1</span>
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

