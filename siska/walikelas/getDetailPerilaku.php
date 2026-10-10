<?php
include "../conn.php";
require "../tanggal.php";
$nisDetail = $_POST['name'];
$semesterPilihan= (int)$_POST['smt'];
$kelas = $_SESSION['kodekelas'];
$tapel = $tapel_global;
$tapel_awal = substr($tapel,0,4); //2018
$tapel_akhir = substr($tapel,-4); //2019
////////////////////////////////////////////////
$html = "";
$html .= "<table border='2' style='width:100%;' class='tampil-data' align=center><tr align=center>
<th width=2%>No</th>
<th width=7%>Tgl</th>
<th width=10%>Mapel</th>
<th width=15%>Guru</th>
<th width=16%>Jenis</th>
<th>Nama<br>Pelanggaran</th>
<th width=4%>Skor</th>
<th width=10%>Tindak Lanjut</th>
</tr>";
if ($semesterPilihan==6){
$data3=mysqli_query($connect,"SELECT DATE(tb_sikap_kelas.tanggal) as hari,tb_mapel.namamapel,tb_siswa.nama,tb_guru.nama as namaguru,tb_sikap_kelas.jenispelanggaran,tb_sikap_kelas.tindaklanjut,tb_pelanggaran_buku_merah.namapelanggaran,tb_sikap_kelas.skor FROM tb_sikap_kelas
JOIN tb_siswa
ON tb_siswa.nis = tb_sikap_kelas.nis
JOIN tb_pelanggaran_buku_merah
ON tb_pelanggaran_buku_merah.kodepelanggaran = tb_sikap_kelas.keterangan
JOIN tb_guru
ON tb_guru.kodeguru = tb_sikap_kelas.kodeguru
JOIN tb_mapel
ON tb_mapel.kodemapel = tb_sikap_kelas.kodemapel
WHERE tb_sikap_kelas.nis = '$nisDetail' AND tb_sikap_kelas.tahunpelajaran = '$tapel_global' AND tb_mapel.tahunpelajaran = '$tapel_global' AND YEAR(tb_sikap_kelas.tanggal)='$tapel_awal'
ORDER by tb_sikap_kelas.jenispelanggaran ASC, tb_guru.nama ASC , tb_sikap_kelas.tanggal ASC;");

}else{
$data3=mysqli_query($connect,"SELECT DATE(tb_sikap_kelas.tanggal) as hari,tb_mapel.namamapel,tb_siswa.nama,tb_guru.nama as namaguru,tb_sikap_kelas.jenispelanggaran,tb_sikap_kelas.tindaklanjut,tb_pelanggaran_buku_merah.namapelanggaran,tb_sikap_kelas.skor FROM tb_sikap_kelas
JOIN tb_siswa
ON tb_siswa.nis = tb_sikap_kelas.nis
JOIN tb_pelanggaran_buku_merah
ON tb_pelanggaran_buku_merah.kodepelanggaran = tb_sikap_kelas.keterangan
JOIN tb_guru
ON tb_guru.kodeguru = tb_sikap_kelas.kodeguru
JOIN tb_mapel
ON tb_mapel.kodemapel = tb_sikap_kelas.kodemapel
WHERE tb_sikap_kelas.nis = '$nisDetail' AND tb_sikap_kelas.tahunpelajaran = '$tapel_global' AND tb_mapel.tahunpelajaran = '$tapel_global' AND YEAR(tb_sikap_kelas.tanggal)='$tapel_akhir'
ORDER by tb_sikap_kelas.jenispelanggaran ASC, tb_guru.nama ASC , tb_sikap_kelas.tanggal ASC;");
}
$no = 1;
while ($hasil2=mysqli_fetch_array($data3)){
	    $tanggal = $hasil2["hari"];
    $pecah_tgl = explode("-", $tanggal);
    $thn = $pecah_tgl[0];
    $bln = $pecah_tgl[1];
    $tgl = $pecah_tgl[2];
    $tanggal2 = $tgl ." ". $bulan_indo_short[$bln] . "<br>" . $thn;

$html .= "<tr align=center><td>$no</td>
<td align=left>$tanggal2</td>
<td>$hasil2[namamapel]</td>
<td>$hasil2[namaguru]</td>
<td>$hasil2[jenispelanggaran]</td>
<td>$hasil2[namapelanggaran]</td>
<td><strong>$hasil2[skor]</strong></td>
<td>$hasil2[tindaklanjut]</td>
</tr>";
$no++;
}

////////////////////////////////////////////////
$html .= "</table>";
$callback = array('data_detail_perilaku'=>$html); 
echo json_encode($callback);
?>