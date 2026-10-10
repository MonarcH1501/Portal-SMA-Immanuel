<link rel="stylesheet" type="text/css" href="../loader.css">
<?php
include "../conn.php";
$batalMapel = implode($_POST["batalMapel"]);
$batalTanggal = implode($_POST["batalTanggal"]);
$batalKelas = implode($_POST["batalKelas"]);
$query = "DELETE FROM tb_status_presensi WHERE kodemapel ='$batalMapel' AND tanggal='$batalTanggal'";
mysqli_query($connect, $query);
?>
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
