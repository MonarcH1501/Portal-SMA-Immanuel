<link rel="stylesheet" type="text/css" href="../loader.css">
<?php
include "../conn.php";
$tanggal = date("Y-m-d"); //tanggal
$tapel = $tapel_global;
$guru = implode($_POST['guru']);
$hadir = isset ($_POST['hadir']) ? $_POST['hadir']:'';
$nihil = isset($_POST['hadir'][0]) ? 1 : 0;
$kelas = $_SESSION['kodekelas'];
@$nis = $_POST['nis']; //no , tanggal,kodeguru,[nis,absen,keterangan]
@$absen = $_POST['dropdown'];
@$ket = $_POST['keterangan'];
	$cekbaris = mysqli_query($mysqli,"SELECT absen
			FROM tb_absen
			WHERE tb_absen.kodeguru='$guru' AND tanggal = '$tanggal';");
			$barisbaru = mysqli_num_rows($cekbaris);//0
@$angkabaru = count($nis);//1.2.3
$status = $angkabaru + $barisbaru;
$cek_data_mapel = "SELECT * FROM `tb_mapel` where kodekelas='$kelas' and kodeguru='$guru'";
$exe_mapel = mysqli_query($mysqli,$cek_data_mapel);
$array_mapel = mysqli_fetch_array($exe_mapel);
$query = "INSERT INTO tb_absen VALUES ";
$sikap_alpa = "INSERT INTO tb_sikap_kelas VALUES ";

if ($guru == "0"){
	echo "<script type='text/javascript'>
	alert('Guru Mapel Kosong');
	document.location='absen.php';
	</script>";
	} else {	
	if ($nihil == "1") {
	$data_siswa = mysqli_query($mysqli,"SELECT tb_status_presensi.tanggal, tb_status_presensi.kodekelas, tb_status_presensi.status
			FROM tb_status_presensi
			WHERE tb_status_presensi.kodekelas='$kelas' AND tb_status_presensi.tanggal = '$tanggal';");
			$jumlah = mysqli_num_rows($data_siswa);
		if ($jumlah == 0){
		$query = "INSERT INTO `tb_status_presensi` (`no`, `tanggal`, `jampelajaran`, `kodekelas`, `kodeguru`, `kodemapel`, `status`, `keterangan`, `tahunpelajaran`) VALUES ('', '$tanggal', '1,2,3,4,5,6,7,8,9,10', '$kelas', '$guru', '$array_mapel[kodemapel]', 'sudah', 'Masuk Semua', '$tapel');";
		$mysqli->query($query);
		} else {
		$query3="UPDATE `tb_status_presensi` SET `kodekelas` = '$kelas', `keterangan` = '$status' WHERE `tb_status_absen`.`tanggal` = '$tanggal' AND kodemapel='$array_mapel[kodemapel]';";
		$mysqli->query($query3);
		}
		$mysqli->close();
		} else if ($guru == "0"){
	echo '<script type="text/javascript">
	alert("Guru Mapel Kosong");
	document.location="absen.php";
	</script>';
	}else{
		$index = 0; 
		foreach($nis as $datanis){ 
			$query .= "('','".$tanggal."','".$guru."','".$datanis."','".$absen[$index]."','".$ket[$index]."','".$tapel."'),";
			if ($absen[$index]=="A"){
				$sikap_alpa .= "('','".$tanggal."','".$guru."','".$array_mapel['kodemapel']."','".$datanis."','Kedisiplinan','DISP-19','nasihat','".$tapel."','10','1'),";
			}
			$index++;
		}
		$sikap_alpa = substr($sikap_alpa, 0, strlen($sikap_alpa) - 1).";";
		$query = substr($query, 0, strlen($query) - 1).";";
		mysqli_query($mysqli, $query);
		mysqli_query($mysqli, $sikap_alpa);
		$query2 = "INSERT INTO `tb_status_presensi` (`no`, `tanggal`, `jampelajaran`, `kodekelas`, `kodeguru`, `kodemapel`, `status`, `keterangan`, `tahunpelajaran`) VALUES ('', '$tanggal', '1,2,3,4,5,6,7,8,9,10', '$kelas', '$guru', '$array_mapel[kodemapel]', 'sudah', '$status orang', '$tapel');";		
		mysqli_query($mysqli, $query2);
		$mysqli->close();
	}
}		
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
