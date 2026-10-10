<?php
include "../conn.php";
$tanggalpick = $_POST['tanggalpick'];
$namaguru = $_POST['namaguru'];
$jenisterlambat = $_POST['jenisterlambat'];
$tambah = $_POST['tambah'];
$akumulasi = $tanggalpick."-".$namaguru."-".$jenisterlambat."-".$tambah;
if ($tambah > 10){
$total = 10;	
} else {
$total = $tambah;	
}
if ($total>0){
$html = "<form action='simpanAbsen.php' method='post'>";
$html .= "<table width=96% align=center rules='none'>";
$baris = $total+1;
$html .= "<tr><td rowspan=$baris>Absensi<br>Peserta Didik</td></tr>";
$html .= "<input type=text hidden id=validasi name=validasi[] value=$tanggalpick>
<input type=text hidden id=tanggalpick name=tanggalpick value=$namaguru>
<input type=text hidden id=kegiatan name=kegiatan[] value=$jenisterlambat>
<input type=text hidden id=detilkegiatan name=detilkegiatan[] value=$tambah>";	
for($i=1;$i<=$total;$i++){
$data_siswa = mysqli_query($mysqli,"SELECT DISTINCT kodekelas FROM `tb_siswa_detail` WHERE tahunpelajaran='$tapel_global';");
$html .= "<tr><td><select name=siswa[] class='dropdown-absen' style=margin-bottom:5px;><option value='' style='display:none'>-- Pilih Kelas --</option>";			
			while ($baris = mysqli_fetch_array($data_siswa)){
			$html .= "<option value=$baris[kodekelas]>$baris[kodekelas]</option>";
			}
			$html .= "</select></td>";
$html .= "<td><select name=absen[] class='dropdown-absen' style=margin-bottom:5px;>
<option value='' style='display:none'>-- Pilih Absensi --</option>
<option value='S'>Sakit</option>
<option value='I'>Izin</option>
<option value='A'>Alpa</option>
</select></td>";
}
$html .= "<tr><td colspan=4 align=right style=padding-bottom:15px;><input type='submit' name='simpan' value='Simpan' class='loginbtn'></td></tr>";
$html .= "</table>";	
}
else {
$html = "";
}
///////////////////////////////////////////////////////////////

$callback = array('data_tambah_absen'=>$html); 
echo json_encode($callback);
?>