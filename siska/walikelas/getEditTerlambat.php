<?php
session_start();
include "../conn.php";
include "../tanggal.php";
$datepicker= $_POST['datepickerterlambat'];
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
        $data_siswa = mysqli_query($connect,"SELECT tb_terlambat.no,tb_terlambat.tanggal,tb_terlambat.status, tb_terlambat.keterangan, tb_siswa.nama, tb_guru.nama as namaguru,tb_terlambat.nis,tb_terlambat.kodeguru FROM tb_terlambat JOIN tb_guru ON tb_terlambat.kodeguru = tb_guru.kodeguru JOIN tb_siswa ON tb_siswa.nis = tb_terlambat.nis WHERE tb_terlambat.tanggal LIKE '$tanggal_cari%'");
		$no=1;		
        $html = "<br>Tanggal : $tanggal_indo";
		$html .= "<form method='post'><table border='2' width='100%' class='tampil-data'>
        <tr align='center'>
        <th width='2%'>NO</th>
 		<th width='20%'><center>Guru</th>
        <th width='10%'><center>NIS</center></th>
 		<th width='30%'><center>Nama</center></th>
		<th><center>Alasan</center></th>
        <th width='3%'><center>Hapus</center></th>
 		</tr>";
		while ($data = mysqli_fetch_array($data_siswa)){
		$html .= "
		<tr>
		<td align=center>$no</td>
		<td>$data[namaguru]</td>
		<td>$data[nis]</td>
		<td>$data[nama]";
		$html .= "</td>
		<td>$data[keterangan]</td>
		<td align='center'><a class='confirm' href='hapusTerlambat.php?no=$data[no]' style='cursor:pointer;')><img src='../images/trash.png' width='60%' height='10%' title='Hapus Data'></a></td>
		</tr>";
		$no++;
		}
		$html .= "</table></form>";
///////////////////////////////////////////////////////////////

$callback = array('data_edit_terlambat'=>$html); 
echo json_encode($callback);
?>
