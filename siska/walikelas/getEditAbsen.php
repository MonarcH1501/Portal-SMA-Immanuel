<?php
include "../conn.php";
include "../tanggal.php";
$datepicker= $_POST['datepicker'];
$kelas = $_SESSION['kodekelas'];
$tapel = $tapel_global;
$tapel_awal = substr($tapel,0,4); //2018
$tapel_akhir = substr($tapel,-4); //2019
function ubahTanggal($datepicker){
 	$pisah = explode('/',$datepicker);
 	$array = array($pisah[2],$pisah[0],$pisah[1]);
 	$satukan = implode('-',$array);
 	return $satukan;
	}
	$tanggal_cari = ubahTanggal($datepicker);
	$tanggal_indo = tgl_indo($tanggal_cari);
        $data_siswa = mysqli_query($connect,"SELECT tb_siswa_detail.kodekelas,tb_presensi.no,tb_presensi.jampelajaran,tb_presensi.tanggal,tb_presensi.absen, tb_presensi.keterangan, tb_siswa.nama, tb_guru.nama as namaguru,tb_presensi.nis,tb_presensi.kodeguru FROM tb_presensi JOIN tb_guru ON tb_presensi.kodeguru = tb_guru.kodeguru JOIN tb_siswa ON tb_siswa.nis = tb_presensi.nis JOIN tb_siswa_detail ON tb_siswa_detail.nis = tb_presensi.nis WHERE tb_presensi.tanggal LIKE '%$tanggal_cari%' AND tb_siswa_detail.kodekelas='$kelas' ORDER by tb_presensi.nis ASC, tb_presensi.jampelajaran ASC");
        $data_siswa2 = mysqli_query($connect,"SELECT tb_siswa_detail.kodekelas,tb_absen.no,tb_absen.tanggal,tb_absen.absen, tb_absen.keterangan, tb_siswa.nama, tb_guru.nama as namaguru,tb_absen.nis,tb_absen.kodeguru FROM tb_absen JOIN tb_guru ON tb_absen.kodeguru = tb_guru.kodeguru JOIN tb_siswa ON tb_siswa.nis = tb_absen.nis JOIN tb_siswa_detail ON tb_siswa_detail.nis = tb_absen.nis WHERE tb_absen.tanggal LIKE '%$tanggal_cari%' AND tb_siswa_detail.kodekelas='$kelas' ORDER by tb_absen.nis ASC");
		$no=1;		
        $html = "<br>Tanggal : $tanggal_indo";
		$html .= "<form action='editAbsen.php' method='post'><table border='2' width='100%' class='tampil-data'>
        <tr align='center'>
        <th width='2%'>NO</th>
 		<th width='20%'><center>Guru</th>
        <th width='30%'><center>Nama Siswa</center></th>
 		<th width='13%'><center>Absen</center></th>
		<th><center>Keterangan</center></th>
        <th width='3%'><center>Hapus</center></th>
 		</tr>";
if(mysqli_num_rows($data_siswa)>0){
		while ($data = mysqli_fetch_array($data_siswa)){
		$html .= "
		<tr>
		<td align=center>$no</td>
		<input type=hidden id='no' name='no[]' value='$data[no]'>
		<input type=hidden id='tanggal' name='tanggal[]' value='$data[tanggal]'>
		<td align=center>$data[namaguru]<br><strong>(Jam : $data[jampelajaran] )</strong></td>
		<input type=hidden id='guru' name='guru[]' value='$data[kodeguru]'>
		<td align=center>$data[nama]</td>
		<input type=hidden id='siswa' name='siswa[]' value='$data[nis]'>
		<td align=center>
		<select name=absen[] style='margin: 2px 0;margin-left:5px;margin-right: 5px;border: 2px solid #CCC;border-radius: 4px;width: 90%'><option value=$data[absen] selected style=display:none;>";
		if ($data['absen']=="S"){
		$data_absen="Sakit";
		} else if ($data['absen']=="I"){
		$data_absen="Izin";
		} else if ($data['absen']=="A"){
		$data_absen="Alpa";
		} else {
		$data_absen="Belum Ada Keterangan";	
		}
		$html .= "$data_absen</option><option value=S>Sakit</option><option value=I>Izin</option><option value=A>Alpa</option></select></td>
		<td><textarea name='keterangan[]' maxlength='300' required id='keterangan' style='border-radius: 4px;width: 100%';border: 2px solid #CCC;'>$data[keterangan]</textarea></td>
		<td align='center'><a class='confirm' href='hapusAbsen.php?no=$data[no]' style='cursor:pointer;')><img src='../images/trash.png' width='40%' height='40px' title='Hapus Data'></a></td>
		</tr>";
		$no++;
		}}else{
		while ($data = mysqli_fetch_array($data_siswa2)){
		$html .= "
		<tr>
		<td align=center>$no</td>
		<input type=hidden id='no' name='no[]' value='$data[no]'>
		<input type=hidden id='tanggal' name='tanggal[]' value='$data[tanggal]'>
		<td align=center>$data[namaguru]</td>
		<input type=hidden id='guru' name='guru[]' value='$data[kodeguru]'>
		<td align=center>$data[nama]</td>
		<input type=hidden id='siswa' name='siswa[]' value='$data[nis]'>
		<td align=center>
		<select name=absen[] style='margin: 2px 0;margin-left:5px;margin-right: 5px;border: 2px solid #CCC;border-radius: 4px;width: 90%'><option value=$data[absen] selected style=display:none;>";
		if ($data['absen']=="S"){
		$data_absen="Sakit";
		} else if ($data['absen']=="I"){
		$data_absen="Izin";
		} else if ($data['absen']=="A"){
		$data_absen="Alpa";
		} else {
		$data_absen="Belum Ada Keterangan";	
		}
		$html .= "$data_absen</option><option value=S>Sakit</option><option value=I>Izin</option><option value=A>Alpa</option></select></td>
		<td><textarea name='keterangan[]' maxlength='300' required id='keterangan' style='border-radius: 4px;width: 100%';border: 2px solid #CCC;'>$data[keterangan]</textarea></td>
		<td align='center'><a class='confirm' href='hapusAbsen.php?no=$data[no]' style='cursor:pointer;')><img src='../images/trash.png' width='40%' height='40px' title='Hapus Data'></a></td>
		</tr>";
		$no++;
		}}
		$html .= "</table><p align='right' style='margin-top:10px;'><input type='submit' class='btn loginbtn' id='simpan' name='simpan' value='Ubah'></p></form>";
///////////////////////////////////////////////////////////////

$callback = array('data_edit_absen'=>$html); 
echo json_encode($callback);
?>
