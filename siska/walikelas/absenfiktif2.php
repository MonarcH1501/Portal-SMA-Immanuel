<?php
include "../conn.php";
$bulan = "07";//$_POST['bulan'];
$kelas = "XII D";//$_SESSION['kodekelas'];
$tapel = "2021 / 2022";//$tapel_global;
$tapel_awal = substr($tapel,0,4); //2018
$tapel_akhir = substr($tapel,-4); //2019
$noday = cal_days_in_month(CAL_GREGORIAN,$bulan,$tapel_akhir);
$hari = intval($noday);

$html = "<table border='2' width='100%' class='tampil-data'>
<tr align='center'>
<th rowspan='2' width='2%'>No</th>
<th rowspan='2' width='7%'>NIS</th>
<th rowspan='2' width='20%'>Nama</th>
<th colspan='$hari' width='65%'>Tanggal</th>
<th rowspan='2' width='2%'>S</th>
<th rowspan='2' width='2%'>I</th>
<th rowspan='2' width='2%'>A</th>
<th rowspan='2' width='2%'>B</th>
</tr><tr>";
$n=1;
while ($n<$noday+1){
if ($n<10){
$nx = "0".$n;
} else {
$nx = $n;	
}
$html .= "<td width='3%' align='center' style='background:#333;color:#FFF;border-color:#FFF;'><b>$nx</b></td>";//tanggal
$n++;
}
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
$html .="</tr><tr>
<td align=center style='  padding-top:5px;
  padding-bottom:5px;
  padding-right:10px; '>$no</td>
<td style='  padding-top:5px;
  padding-bottom:5px;
  padding-right:10px; '>&nbsp;$hasil[nis]</td>
<td style='  padding-top:5px;
  padding-bottom:5px;
  padding-right:10px; '>$tampil</td>";
//---------------------------------------------------
  
$n=1;
while ($n<$noday+1) {
if ($bulan > 6){
$jumlahSesi = mysqli_query($connect,"SELECT COUNT(*) as total FROM tb_status_presensi WHERE Month(tb_status_presensi.tanggal)='$bulan' AND day(tb_status_presensi.tanggal)='$n' AND YEAR(tb_status_presensi.tanggal)='$tapel_awal' AND tb_status_presensi.kodekelas='$kelas'");
$hasilJSesi = mysqli_fetch_array($jumlahSesi);
$totalSesi = intval($hasilJSesi['total']);
echo $totalSesi;
	
$jumlahSakit = mysqli_query($connect,"SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='$bulan' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_awal' AND nis='$hasil[nis]' AND absen='S'");
$hasilJSakit = mysqli_fetch_array($jumlahSakit);
$bobotSakit = 3;
$totalSakit = intval($hasilJSakit)*$bobotSakit;

$jumlahIzin = mysqli_query($connect,"SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='$bulan' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_awal' AND nis='$hasil[nis]' AND absen='I'");
$hasilJIzin = mysqli_fetch_array($jumlahIzin);
$bobotIzin = 2;
$totalIzin = intval($hasilJIzin)*$bobotIzin;

$jumlahAlpa = mysqli_query($connect,"SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='$bulan' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_awal' AND nis='$hasil[nis]' AND absen='A'");
$hasilJAlpa = mysqli_fetch_array($jumlahAlpa);
$bobotAlpa = 1;
$totalAlpa = intval($hasilJAlpa)*$bobotAlpa;

$totalSIA = $hasilJSakit+$hasilJIzin+$hasilJAlpa;
$rasioHadir = intval($totalSIA) / intval($totalSesi);
if ($rasioHadir > 0.5){
$html .= "<td align='center'>.</td>";	
}else{
$html .= "<td align='center'>!</td>";	
}
								//$html .="<td align='center' bgcolor='#199FD2'><b>$hasil2[absen]</b></td>";//S
								//$html .= "<td align='center' bgcolor='#EADC0A'><b>$hasil2[absen]</b></td>";//I
								//$html .= "<td align='center' bgcolor='#EB5860'><b>$hasil2[absen]</b></td>";//A
								//$html .= "<td align='center' bgcolor='#3EAB35'><b>$hasil2[absen]</b></td>";//B
							 
//-----------------------------------------------------------------------------------------------------------------------------------							
}else {
$data2=mysqli_query($connect,"SELECT tb_absen.absen from tb_siswa_detail, tb_siswa,tb_absen where tb_siswa.nis=tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas = '$kelas' AND Month(tb_absen.tanggal)='$bulan' AND day(tb_absen.tanggal)='$n' AND tb_siswa.nis='$hasil[nis]'  AND YEAR(tb_absen.tanggal)='$tapel_akhir'");
							$adadata=0;
							while ($hasil2=mysqli_fetch_array($data2)){
								if ($hasil2['absen'] == "S"){
								$html .="<td align='center' bgcolor='#199FD2'><b>$hasil2[absen]</b></td>";
								}else if ($hasil2['absen'] == "I"){
								$html .= "<td align='center' bgcolor='#EADC0A'><b>$hasil2[absen]</b></td>";
								} else if ($hasil2['absen'] == "A"){
								$html .= "<td align='center' bgcolor='#EB5860'><b>$hasil2[absen]</b></td>";
								} else {
								$html .= "<td align='center' bgcolor='#3EAB35'><b>$hasil2[absen]</b></td>";
								} 
							$adadata=2;
							}
							if ($adadata<=1) {
							$html .= "<td align='center'>.</td>";
							}								
							}
	$n++;
 }
if ($bulan > 6){
$data3=mysqli_query($connect,"SELECT count(*) as jumdata from tb_siswa_detail,tb_siswa,tb_absen where tb_siswa.nis=tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas = '$kelas' AND Month(tb_absen.tanggal)='$bulan' AND tb_absen.absen='S' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_awal'");
while ($hasil2=mysqli_fetch_array($data3)){
if($hasil2['jumdata']>0){
$html .="<td align='center' bgcolor='#199FD2'><b>$hasil2[jumdata]</b></td>";
}else{
$html .="<td align='center'><b>$hasil2[jumdata]</b></td>";
}
}
$data3=mysqli_query($connect,"SELECT count(*) as jumdata from tb_siswa_detail,tb_siswa,tb_absen where tb_siswa.nis=tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas = '$kelas' AND Month(tb_absen.tanggal)='$bulan' AND tb_absen.absen='I' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_awal'");
while ($hasil2=mysqli_fetch_array($data3)){
if($hasil2['jumdata']>0){
$html .="<td align='center' bgcolor='#EADC0A'><b>$hasil2[jumdata]</b></td>";
}else{
$html .="<td align='center'><b>$hasil2[jumdata]</b></td>";
}
}
$data3=mysqli_query($connect,"SELECT count(*) as jumdata from tb_siswa_detail,tb_siswa,tb_absen where tb_siswa.nis=tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas = '$kelas' AND Month(tb_absen.tanggal)='$bulan' AND tb_absen.absen='A' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_awal'");
while ($hasil2=mysqli_fetch_array($data3)){
if($hasil2['jumdata']>0){
$html .="<td align='center' bgcolor='#EB5860'><b>$hasil2[jumdata]</b></td>";
}else{
$html .="<td align='center'><b>$hasil2[jumdata]</b></td>";
}
}
$data3=mysqli_query($connect,"SELECT count(*) as jumdata from tb_siswa_detail,tb_siswa,tb_absen where tb_siswa.nis=tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas = '$kelas' AND Month(tb_absen.tanggal)='$bulan' AND tb_absen.absen='B' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_awal'");
while ($hasil2=mysqli_fetch_array($data3)){
if($hasil2['jumdata']>0){
$html .="<td align='center' bgcolor='#3EAB35'><b>$hasil2[jumdata]</b></td>";
}else{
$html .="<td align='center'><b>$hasil2[jumdata]</b></td>";
}
}
} else {
$data3=mysqli_query($connect,"SELECT count(*) as jumdata from tb_siswa_detail,tb_siswa,tb_absen where tb_siswa.nis=tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas = '$kelas' AND Month(tb_absen.tanggal)='$bulan' AND tb_absen.absen='S' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_akhir'");
while ($hasil2=mysqli_fetch_array($data3)){
if($hasil2['jumdata']>0){
$html .="<td align='center' bgcolor='#199FD2'><b>$hasil2[jumdata]</b></td>";
}else{
$html .="<td align='center'><b>$hasil2[jumdata]</b></td>";
}
}
$data3=mysqli_query($connect,"SELECT count(*) as jumdata from tb_siswa_detail,tb_siswa,tb_absen where tb_siswa.nis=tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas = '$kelas' AND Month(tb_absen.tanggal)='$bulan' AND tb_absen.absen='I' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_akhir'");
while ($hasil2=mysqli_fetch_array($data3)){
if($hasil2['jumdata']>0){
$html .="<td align='center' bgcolor='#EADC0A'><b>$hasil2[jumdata]</b></td>";
}else{
$html .="<td align='center'><b>$hasil2[jumdata]</b></td>";
}
}
$data3=mysqli_query($connect,"SELECT count(*) as jumdata from tb_siswa_detail,tb_siswa,tb_absen where tb_siswa.nis=tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas = '$kelas' AND Month(tb_absen.tanggal)='$bulan' AND tb_absen.absen='A' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_akhir'");
while ($hasil2=mysqli_fetch_array($data3)){
if($hasil2['jumdata']>0){
$html .="<td align='center' bgcolor='#EB5860'><b>$hasil2[jumdata]</b></td>";
}else{
$html .="<td align='center'><b>$hasil2[jumdata]</b></td>";
}
}
$data3=mysqli_query($connect,"SELECT count(*) as jumdata from tb_siswa_detail,tb_siswa,tb_absen where tb_siswa.nis=tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas = '$kelas' AND Month(tb_absen.tanggal)='$bulan' AND tb_absen.absen='B' AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_akhir'");
while ($hasil2=mysqli_fetch_array($data3)){
if($hasil2['jumdata']>0){
$html .="<td align='center' bgcolor='#3EAB35'><b>$hasil2[jumdata]</b></td>";
}else{
$html .="<td align='center'><b>$hasil2[jumdata]</b></td>";
}
}
	
}
 $html .= "</tr>";
 $no++;
 }
 $html .="</table><div class=line></div>";
///////////////////////////////////////////////////////////////

$callback = array('data_absen'=>$html); 
echo json_encode($callback);
?>
