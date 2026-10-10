<link rel="stylesheet" type="text/css" href="../loader.css">
<?php
include "../conn.php";
$nis = $_POST["nis"];
$kodeekskul = $_POST["kodeekskul"];
$kelas = $_POST["kodekelas"];
$nilai = $_POST["nilai"];
$deskripsi = $_POST["deskripsi"];
$tapel = $_SESSION["tahunpelajaran"];
//$semester
$N = count($nis);
for ($i = 0; $i < $N; $i++) {
    $result = mysqli_query(
        $connect,
        "UPDATE tb_nilai_ekskul SET nilai='$nilai[$i]', deskripsi='$deskripsi[$i]', semester='$semester' where nis='$nis[$i]' AND kodeekskul='$kodeekskul[$i]' AND tahunpelajaran = '$tapel'"
    );
}
mysqli_close($connect);
?>
<br><br><br><br><br><br><br><br><h1>Data Berhasil Disimpan</h1>		
<div class="loader2">Loading...</div>
<span id="counter" hidden>3</span>
<script type="text/javascript">
 function countdown() {
    var i = document.getElementById('counter');
    i.innerHTML = parseInt(i.innerHTML)-1;
 if (parseInt(i.innerHTML)<=0) {
  window.location='ekskul.php';
  window.close();
 }
}
setInterval(function(){ countdown(); },1000);
</script>