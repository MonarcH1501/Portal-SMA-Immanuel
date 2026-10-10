<link rel="stylesheet" type="text/css" href="../loader.css">
<?php
include "../conn.php";
include "../tanggal.php";
$nis = $_POST['nis'];
$disiplin = implode($_POST['disiplin']);
$jujur = implode($_POST['jujur']);
$santun = implode($_POST['santun']);
$peduli = implode($_POST['peduli']);
$tanggungjawab = implode($_POST['tanggungjawab']);
$responsif = implode($_POST['responsif']);
$proaktif = implode($_POST['proaktif']);
$semester = $_POST['semesterpilihan'];
$tapel = $tapel_global;
$tapel_awal = substr($tapel,0,4); //2018
$tapel_akhir = substr($tapel,-4); //2019
if ($semester == 6){
$semester = "GJL ".$tapel_awal;	
}else{
$semester = "GNP ".$tapel_akhir;		
}
$query = "INSERT INTO tb_sosial VALUES ";
$ar = "2";
$index = 0;
foreach($nis as $datanis){
$cekSosial = mysqli_query($mysqli,"SELECT * FROM tb_sosial WHERE nis='$datanis' AND semester='$semester'");
$rowSosial = mysqli_num_rows($cekSosial);
if ($rowSosial == 0){
$query .= "('','".$datanis."','".$semester."','".$disiplin[$index]."','".$jujur[$index]."','".$santun[$index]."','".$peduli[$index]."','".$tanggungjawab[$index]."','".$responsif[$index]."','".$proaktif[$index]."','".$ar."'),";	
}else{
$update = mysqli_query($connect,"UPDATE `tb_sosial` SET `disiplin` = '$disiplin[$index]', `jujur` = '$jujur[$index]', `santun` = '$santun[$index]', `peduli` = '$peduli[$index]', `tanggungjawab` = '$tanggungjawab[$index]', `responsif` = '$responsif[$index]', `proaktif` = '$proaktif[$index]', `hasilakhir` = '$ar' WHERE `tb_sosial`.`nis` = '$datanis' AND semester='$semester'");	
}
$index++;
}
$query = substr($query, 0, strlen($query) - 1).";";
mysqli_query($mysqli, $query);
$mysqli->close();
?>
<br><br><br><br><br><br><br><br><h1>Data Berhasil Disimpan</h1>		
<div class="loader2">Loading...</div>
<span id="counter" hidden>3</span>
<script type="text/javascript">
 function countdown() {
    var i = document.getElementById('counter');
    i.innerHTML = parseInt(i.innerHTML)-1;
 if (parseInt(i.innerHTML)<=0) {
  window.location='perilaku.php';
  window.close();
 }
}
setInterval(function(){ countdown(); },1000);
</script>