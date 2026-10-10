<script src="https://ajax.googleapis.com/ajax/libs/jquery/2.1.1/jquery.min.js"></script>
<?php
include "../conn.php";
$bulan = 7;//$_POST['bulan'];
$kelas = "XII D";//$_SESSION['kodekelas'];
$tapel = "2021 / 2022";//$tapel_global;
$tapel_awal = substr($tapel,0,4); //2018
$tapel_akhir = substr($tapel,-4); //2019
$noday = cal_days_in_month(CAL_GREGORIAN,$bulan,$tapel_akhir);
$hari = intval($noday);
?>
<table border='2' width='100%' class='tampil-data'>
<?php
//--Selesai Header
$data = mysqli_query($connect,"SELECT tb_siswa_detail.kodekelas,tb_siswa.nama,tb_siswa.nis FROM tb_siswa JOIN tb_siswa_detail WHERE tb_siswa_detail.nis = tb_siswa.nis AND tb_siswa_detail.kodekelas = '$kelas' ORDER BY tb_siswa.nama ASC");
if ($data == FALSE){
die(mysqli_errno());
}
$no=1;
while ($hasil = mysqli_fetch_array($data)){
$nama = explode(" ",$hasil['nama']);
				if (count($nama)== 1){
				$tampil = $hasil['nama'];
				} else if (count($nama)==2){
				$tampil = $nama[0]." ".$nama[1][0].".";	
				} else {
				$depan = $nama[0];
				$tengah = $nama[1][0].". ";
				$belakang = $nama[2][0].". ";
				if (isset($nama[3][0])){
				$belakang2 = $nama[3][0].". ";
				} else {
				$belakang2 = "";	
				}
				if (isset($nama[4][0])){
				$belakang3 = $nama[4][0].". ";
				} else {
				$belakang3 = "";	
				}
				if (isset($nama[5][0])){
				$belakang4 = $nama[5][0].". ";
				} else {
				$belakang4 = "";	
				}
				if (isset($nama[6][0])){
				$belakang5 = $nama[6][0].". ";
				} else {
				$belakang5 = "";	
				}
				if (isset($nama[7][0])){
				$belakang6 = $nama[7][0].". ";
				} else {
				$belakang6 = "";	
				}																
				$tampil = $depan." ".$tengah." ".$belakang.$belakang2.$belakang3.$belakang4.$belakang5.$belakang6;
				}
echo "<tr>
<td style='display:none;'>$no</td>
<td style='display:none;'>&nbsp;$hasil[nis]</td>
<td style='display:none;'>$tampil</td>";
//--Konten  
$n=1;
while ($n<$noday+1) {
if ($bulan > 6){
$jumlahSesi = mysqli_query($connect,"SELECT COUNT(*) as total FROM tb_status_presensi WHERE Month(tb_status_presensi.tanggal)='$bulan' AND day(tb_status_presensi.tanggal)='$n' AND YEAR(tb_status_presensi.tanggal)='$tapel_awal' AND tb_status_presensi.kodekelas='$kelas'");
$hasilJSesi = mysqli_fetch_array($jumlahSesi);
$totalSesi = intval($hasilJSesi['total']);
if ($totalSesi == 0){
echo "<td style='display:none;'>&nbsp;</td>";		
}else{
$jumlahSakit = mysqli_query($connect,"SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='$bulan' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_awal' AND nis='$hasil[nis]' AND absen='S'");
$arrayJSakit = mysqli_fetch_array($jumlahSakit);
$hasilJSakit = intval($arrayJSakit['total']);
$bobotSakit = 3;
$totalSakit = intval($hasilJSakit)*$bobotSakit;

$jumlahIzin = mysqli_query($connect,"SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='$bulan' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_awal' AND nis='$hasil[nis]' AND absen='I'");
$arrayJIzin = mysqli_fetch_array($jumlahIzin);
$hasilJIzin = intval($arrayJIzin['total']);
$bobotIzin = 2;
$totalIzin = intval($hasilJIzin)*$bobotIzin;

$jumlahAlpa = mysqli_query($connect,"SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='$bulan' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_awal' AND nis='$hasil[nis]' AND absen='A'");
$arrayJAlpa = mysqli_fetch_array($jumlahAlpa);
$totalAlpa = intval($arrayJAlpa['total']);

$totalSIA = $hasilJSakit+$hasilJIzin+$totalAlpa;
$totalHadir = $totalSesi-$totalSIA;
if ($totalHadir > $totalSIA){
echo "<td class='combat' style='display:none;'>0</td>";
}else{
if ($totalSakit>$totalIzin && $totalSakit>$totalAlpa){
echo "<td align='center' bgcolor='#199FD2' class='combat' style='display:none;'><b>1</b></td>";
	}else if($totalIzin>$totalSakit && $totalIzin>$totalAlpa){
echo "<td align='center' bgcolor='#EADC0A' class='combat2' style='display:none;'><b>1</b></td>";
	}else if($totalAlpa>$totalSakit && $totalAlpa>$totalIzin){
echo "<td align='center' bgcolor='#EB5860' class='combat3' style='display:none;'><b>1</b></td>";
	}
	}
}
$n++;
}
}
echo "<td class='total-combat'></td>";
echo "<td class='total-combat2'></td>";
echo "<td class='total-combat3'></td>";
//--Tutup While Keseluruhan 
$n=1;
while ($n<$noday+1) {
if (8 > 6){
$jumlahSesi = mysqli_query($connect,"SELECT COUNT(*) as total FROM tb_status_presensi WHERE Month(tb_status_presensi.tanggal)='8' AND day(tb_status_presensi.tanggal)='$n' AND YEAR(tb_status_presensi.tanggal)='$tapel_awal' AND tb_status_presensi.kodekelas='$kelas'");
$hasilJSesi = mysqli_fetch_array($jumlahSesi);
$totalSesi = intval($hasilJSesi['total']);
if ($totalSesi == 0){
echo "<td style='display:none;'>&nbsp;</td>";		
}else{
$jumlahSakit = mysqli_query($connect,"SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='8' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_awal' AND nis='$hasil[nis]' AND absen='S'");
$arrayJSakit = mysqli_fetch_array($jumlahSakit);
$hasilJSakit = intval($arrayJSakit['total']);
$bobotSakit = 3;
$totalSakit = intval($hasilJSakit)*$bobotSakit;

$jumlahIzin = mysqli_query($connect,"SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='8' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_awal' AND nis='$hasil[nis]' AND absen='I'");
$arrayJIzin = mysqli_fetch_array($jumlahIzin);
$hasilJIzin = intval($arrayJIzin['total']);
$bobotIzin = 2;
$totalIzin = intval($hasilJIzin)*$bobotIzin;

$jumlahAlpa = mysqli_query($connect,"SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='8' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_awal' AND nis='$hasil[nis]' AND absen='A'");
$arrayJAlpa = mysqli_fetch_array($jumlahAlpa);
$totalAlpa = intval($arrayJAlpa['total']);

$totalSIA = $hasilJSakit+$hasilJIzin+$totalAlpa;
$totalHadir = $totalSesi-$totalSIA;
if ($totalHadir > $totalSIA){
echo "<td class='combat' style='display:none;'>0</td>";
}else{
if ($totalSakit>$totalIzin && $totalSakit>$totalAlpa){
echo "<td align='center' bgcolor='#199FD2' class='combat' style='display:none;'><b>1</b></td>";
	}else if($totalIzin>$totalSakit && $totalIzin>$totalAlpa){
echo "<td align='center' bgcolor='#EADC0A' class='combat2' style='display:none;'><b>1</b></td>";
	}else if($totalAlpa>$totalSakit && $totalAlpa>$totalIzin){
echo "<td align='center' bgcolor='#EB5860' class='combat3' style='display:none;'><b>1</b></td>";
	}
	}
}
$n++;
}
}
echo "<td class='total-combat'></td>";
echo "<td class='total-combat2'></td>";
echo "<td class='total-combat3'></td>";
//--Tutup While Keseluruhan
//-----------------------------------------------------
$no++;}
//---------------------------------------------------
?>
<script>
$(document).ready(function () {
    //iterate through each row in the table
    $('tr').each(function () {
        //the value of sum needs to be reset for each row, so it has to be set inside the row loop
        var sum = 0
		var sum2 = 0
		var sum3 = 0
        //find the combat elements in the current row and sum it 
        $(this).find('.combat').each(function () {
            var combat = $(this).text();
            if (!isNaN(combat) && combat.length !== 0) {
                sum += parseFloat(combat);
            }
        });
        $(this).find('.combat2').each(function () {
            var combat2 = $(this).text();
            if (!isNaN(combat2) && combat2.length !== 0) {
                sum2 += parseFloat(combat2);
            }
        });
        $(this).find('.combat3').each(function () {
            var combat3 = $(this).text();
            if (!isNaN(combat3) && combat3.length !== 0) {
                sum3 += parseFloat(combat3);
            }
        });				
        //set the value of currents rows sum to the total-combat element in the current row
        $('.total-combat', this).html(sum);
        $('.total-combat2', this).html(sum2);
        $('.total-combat3', this).html(sum3);
		
    });
});
</script>
