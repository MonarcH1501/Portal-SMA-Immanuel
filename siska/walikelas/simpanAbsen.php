<link rel="stylesheet" type="text/css" href="../loader.css">
<?php
error_reporting(0);
include "../conn.php";
date_default_timezone_set("Asia/Bangkok");
$input = $_POST['siswa'];
function filter($var)
    {
        return !empty($var);
    }
$input_fix = array_filter($input);
$absen = $_POST['absen'];
$tapel = $tapel_global;
$datepicker = $_POST['tanggalpick'];
$validasi = implode($_POST['validasi']);
$guru = implode($_POST['guru']);
$kelas = implode($_POST['kelas']);
$detilkegiatan = implode($_POST['detilkegiatan']);
$kegiatan = implode($_POST['kegiatan']);//kegiatan
	function ubahTanggal($datepicker){
 	$pisah = explode('/',$datepicker);
 	$array = array($pisah[2],$pisah[0],$pisah[1]);
 	$satukan = implode('-',$array);
 	return $satukan;
	}
	$tanggal = ubahTanggal($datepicker);
$query = "INSERT INTO tb_absen VALUES ";
$sikap_alpa = "INSERT INTO tb_sikap_kelas VALUES ";

$index = 0; 
		foreach($input as $datanis){
$cekSpesial = mysqli_query($mysqli,"SELECT * FROM tb_absen WHERE tanggal='$tanggal' AND nis='$datanis'");
$rowSpesial = mysqli_num_rows($cekSpesial);
		if ($rowSpesial == 0){	
		if (!empty($absen[$index]) && !empty($kegiatan)){
			$query .= "('','".$tanggal."','".$guru."','".$datanis."','".$absen[$index]."','".$kegiatan."','".$tapel."'),";
		}}else{
		$update = mysqli_query($connect,"UPDATE `tb_absen` SET `absen` = '$absen[$index]' WHERE tanggal='$tanggal' AND nis='$datanis'");	
		}
			if ($absen[$index]=="A"){
				$sikap_alpa .= "('','".$tanggal."','".$guru."','".$kegiatan."','".$datanis."','Kedisiplinan','DISP-19','nasihat','".$tapel."','10','1'),";
			}			
		$index++;
		}
		$sikap_alpa = substr($sikap_alpa, 0, strlen($sikap_alpa) - 1).";";
		$query = substr($query, 0, strlen($query) - 1).";";
		mysqli_query($mysqli, $query);
		mysqli_query($mysqli, $sikap_alpa);
		$query2 = mysqli_query($mysqli, "INSERT INTO `tb_status_presensi` (`no`, `tanggal`, `jampelajaran`, `kodekelas`, `kodeguru`, `kodemapel`, `status`, `keterangan`, `tahunpelajaran`) VALUES (NULL, '$tanggal', '1,2,3,4,5,6,7,8,9,10', '$kelas', '$guru', '$kegiatan', 'sudah', '".$kegiatan." ".$detilkegiatan."', '$tapel');");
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
  window.location='index.php';
  window.close();
 }
}
setInterval(function(){ countdown(); },1000);
</script>