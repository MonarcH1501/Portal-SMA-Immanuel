<?php
include "../conn.php";
$semester = $_POST['semesterperilaku'];
$semester2 = $_POST['semesterperilaku'];
$kelas = $_SESSION['kodekelas'];
$tapel = $tapel_global;
$tapel_awal = substr($tapel, 0, 4); //2018
$tapel_awal_2 = "GJL " . $tapel_awal;
$tapel_akhir = substr($tapel, -4); //2019
$tapel_akhir_2 = "GNP " . trim($tapel_akhir);
$html = "
<script src='../lib/jquery.min.js' type='text/javascript'></script>
<script type='text/javascript' src='getData.js'></script>	
    
	
    <!-- Bootstrap CSS CDN -->
    <link rel='stylesheet' href='https://stackpath.bootstrapcdn.com/bootstrap/4.1.0/css/bootstrap.min.css' integrity='sha384-9gVQ4dYFwwWSjIDZnLEWnxCjeSWFphJiwGPXr1jddIhOegiu1FwO5qRGvFXOdJZ4' crossorigin='anonymous'>
    <link href='../images/fav.ico' rel='shortcut icon'>
    <!-- Our Custom CSS -->
    <link rel='stylesheet' href='../guru/js/bootstrap_prestasi.css'>
  <script src='https://ajax.googleapis.com/ajax/libs/jquery/3.4.1/jquery.min.js'></script>
  <script src='https://maxcdn.bootstrapcdn.com/bootstrap/3.4.0/js/bootstrap.min.js'></script>
    <!-- Font Awesome JS -->
    <script defer src='https://use.fontawesome.com/releases/v5.0.13/js/solid.js' integrity='sha384-tzzSw1/Vo+0N5UhStP3bvwWPq+uvzCMfrN1fEFe+xBmv1C/AtVX5K0uZtmcHitFZ' crossorigin='anonymous'></script>
    <script defer src='https://use.fontawesome.com/releases/v5.0.13/js/fontawesome.js' integrity='sha384-6OIrr52G08NpOFSZdxxz1xdNSndlD4vdcf/q2myIUVO0VsqaGHJsB0RaBE01VTOY' crossorigin='anonymous'></script>

<style>
thead th { position: sticky; top: 0; }
select.perilaku {
  background: #ff0;
  color: #000;
}

option:not(:checked) {
  background-color: #fff;
}
</style>
<form action='simpanPerilaku.php' method='post'>
<table border='2' class='tampil-data' style='margin-top:10px;'>
<thead>
<tr align='center'>
<th>No</th>
<th>NIS</th>
<th>Nama</th>
<th>Detail</th>";
if ($semester < 1)
{
    $html .= "
<th colspan='2'>Disiplin</th>
<th>Jujur</th>
<th>Santun</th>
<th>Peduli</th>
<th>Tanggung<br>Jawab</th>
<th>Responsif</th>
<th>Proaktif</th>
<th>Nilai<br>S. Sosial</th>
<th>Deskripsi</th></tr></thead><tr>";
}
else if ($semester > 5)
{
    $html .= "
<th>Disiplin</th>
<th>Jujur</th>
<th>Santun</th>
<th>Peduli</th>
<th>Tanggung<br>Jawab</th>
<th>Responsif</th>
<th>Proaktif</th>
<th>Nilai<br>S. Sosial</th>
<th>Deskripsi</th></tr></thead><tr>";
}
$data = mysqli_query($connect, "SELECT tb_siswa_detail.kodekelas,tb_siswa.nama,tb_siswa.nis FROM tb_siswa JOIN tb_siswa_detail WHERE tb_siswa_detail.nis = tb_siswa.nis AND tb_siswa_detail.kodekelas = '$kelas' AND tb_siswa_detail.tahunpelajaran = '$tapel_global' ORDER BY tb_siswa.nama ASC");
if ($data == false)
{
    die(mysqli_errno());
}
$no = 1;
while ($hasil = mysqli_fetch_array($data))
{

    if ($_POST['semesterperilaku'] == 6)
    {
        $hitungPerilaku = mysqli_query($connect, "SELECT COUNT(*) as jumlah FROM `tb_sikap_kelas` WHERE nis='$hasil[nis]' AND month(tanggal)>6 AND tahunpelajaran = '$tapel_global'");
        $hitungSkor = mysqli_query($connect, "SELECT SUM(skor) as poin FROM tb_sikap_kelas where nis='$hasil[nis]'  AND month(tanggal)>6 and durasi='1' AND tahunpelajaran = '$tapel_global'");

    }
    else
    {
        $hitungPerilaku = mysqli_query($connect, "SELECT COUNT(*) as jumlah FROM `tb_sikap_kelas` WHERE nis='$hasil[nis]' AND month(tanggal)<7 AND tahunpelajaran = '$tapel_global'");
        $hitungSkor = mysqli_query($connect, "SELECT SUM(skor) as poin FROM tb_sikap_kelas where nis='$hasil[nis]'  AND month(tanggal)<7 AND tahunpelajaran = '$tapel_global' AND durasi='1'");

    }
    $jumlahHitungPerilaku = mysqli_fetch_array($hitungPerilaku);
    $hasilPerilaku = $jumlahHitungPerilaku['jumlah'];

    //Point
	$cek3Tahun = mysqli_query($connect, "SELECT COUNT(*) as jumlah,skor FROM `tb_sikap_kelas` WHERE nis='$hasil[nis]' AND durasi='1'");
	$jumlah3Tahun = mysqli_fetch_array($cek3Tahun);	
	if ($jumlah3Tahun>0){$tampil3Tahun = $jumlah3Tahun['skor'];}else{ $tampil3Tahun = 0;}
    $jumlahHitungSkor = mysqli_fetch_array($hitungSkor);
    $hasilSkor = 100 - ($tampil3Tahun + ($jumlahHitungSkor['poin']));
    //
    if ($hasilPerilaku > 0)
    {
        $tampilPerilaku = "<strong>" . "Jlh : " . $hasilPerilaku . "<br>S. Poin Akumulasi: " . $hasilSkor . "</strong><br>" . "<button data-id='$hasil[nis]' type='button' class='open-homeEvents btn kontrolpresensi' data-toggle='modal' data-target='#myModal' style='margin-left:5px;margin-right:5px;border: 2px solid #000;background-color: #4CAF50; color: white;'>Detail</button></td>";
    }
    else
    {
        $tampilPerilaku = "<strong>Sangat Baik </strong>" . "<i class='fas fa-thumbs-up'></i>";
    }
    $html .= "</tr><tr>
<td align=center style='  padding-top:5px;
  padding-bottom:5px;
  padding-right:10px; '>$no</td>
<td style='  padding-top:5px;
  padding-bottom:5px;
  padding-right:10px; '>&nbsp;$hasil[nis]<input type='text' name='nis[]' id='nis' value='$hasil[nis]' hidden></td>
<td style='  padding-top:5px;
  padding-bottom:5px;
  padding-right:10px;'>$hasil[nama]
  <input type='hidden' name='nispilihan' id='nispilihan' value='$hasil[nis]'>
  <script>
$('.kontrolpresensi').click(function () {
    var ids = $(this).attr('data-id');
	var smt = document.getElementById('semesterpilihan').value;

	$.ajax({
			type: 'POST', 
			url: 'getDetailPerilaku.php',
			data: {name : ids , smt : smt},
			dataType: 'json',
			beforeSend: function(e) {
				if(e && e.overrideMimeType) {
					e.overrideMimeType('application/json;charset=UTF-8');
				}
			},
			success: function(response){ 
				$('#modal_perilaku').html(response.data_detail_perilaku).show();
			},
			error: function (xhr, ajaxOptions, thrownError) {
				alert(thrownError);
			}
		});
});
  </script>
  <!-- Modal -->
  <div class='modal fade' id='myModal' role='dialog'>
		<div class='modal-dialog' style='max-width: 80%;'>
    
      <!-- Modal content-->
      <div class='modal-content'>
        <div class='modal-header'>
        <h4 class='modal-title'>Rincian Perilaku</h4>
          <button type='button' class='close' data-dismiss='modal'>&times;</button>
        </div>
        <div class='modal-body'>
		<div id='modal_perilaku'>
		</div>
		</div>
        <div class='modal-footer'>
          <button type='button' class='btn btn-default' data-dismiss='modal'>Tutup</button>
        </div>
      </div>
      
    </div>
  </div>
  <input type='hidden' name='semesterpilihan' id='semesterpilihan' value='$semester'>
  </td>
  <td align=center>$tampilPerilaku";
    $no++;
    if ($semester == 6)
    {
        //-------------------Bagian Disiplin Ganjil--------------------------------
        $cari_disiplin = mysqli_query($connect, "SELECT SUM(skor) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_sikap_kelas WHERE tb_siswa.nis = tb_sikap_kelas.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_sikap_kelas.tanggal)>6 AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_sikap_kelas.tanggal)='$tapel_awal' AND tb_sikap_kelas.keterangan LIKE 'DISP%'");
        $hasil_disiplin = mysqli_fetch_array($cari_disiplin);
        $cekTabel = mysqli_query($connect, "SELECT * FROM `tb_sosial` WHERE nis = '$hasil[nis]' AND semester = '$tapel_awal_2'");
        $hasilcekTabel = mysqli_fetch_array($cekTabel);
        $rowcekTabel = mysqli_num_rows($cekTabel);
        if ($hasilcekTabel['disiplin'] == 4)
        {
            $varcekTabel = "SB";
        }
        else if ($hasilcekTabel['disiplin'] == 3)
        {
            $varcekTabel = "B";
        }
        else
        {
            $varcekTabel = "C";
        }
        if ($rowcekTabel > 0)
        {
            $tampil_disiplin = "<select name='disiplin[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$hasilcekTabel[disiplin]' selected style='display:none'>$varcekTabel</option>";
        }
        else
        {
            if ($hasil_disiplin['jumdata'] <= 20)
            {
                $bobot_disiplin = 4;
                $pred_disiplin = "SB";
                $tampil_disiplin = "<select name='disiplin[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$bobot_disiplin' selected style='display:none'>$pred_disiplin</option>";
            }
            else if ($hasil_disiplin['jumdata'] > 40)
            {
                $bobot_disiplin = 2;
                $pred_disiplin = "C";
                $tampil_disiplin = "<select name='disiplin[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_disiplin' selected style='display:none' class='perilaku'>$pred_disiplin</option>";
            }
            else
            {
                $bobot_disiplin = 3;
                $pred_disiplin = "B";
                $tampil_disiplin = "<select name='disiplin[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_disiplin' selected style='display:none' class='perilaku'>$pred_disiplin</option>";
            }
        }
if ($hasil_disiplin['jumdata']>0){
$panggil = "Point : ".$hasil_disiplin['jumdata'];	
}else{
$panggil = "&nbsp<br>";	
}        
		$html .= "
<td align=center>
$panggil";
$html .= "
$tampil_disiplin
<option value='4'>SB</option>
<option value='3'>B</option>
<option value='2'>C</option>
</select></td>";


        //-------------------Bagian Jujur Ganjil--------------------------------
        $cari_jujur = mysqli_query($connect, "SELECT SUM(skor) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_sikap_kelas
WHERE tb_siswa.nis = tb_sikap_kelas.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_sikap_kelas.tanggal)>6 AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_sikap_kelas.tanggal)='$tapel_awal' AND tb_sikap_kelas.keterangan LIKE 'JJUR%'");
        $hasil_jujur = mysqli_fetch_array($cari_jujur);
        $cekTabel = mysqli_query($connect, "SELECT * FROM `tb_sosial` WHERE nis = '$hasil[nis]' AND semester = '$tapel_awal_2'");
        $hasilcekTabel = mysqli_fetch_array($cekTabel);
        $rowcekTabel = mysqli_num_rows($cekTabel);
        if ($hasilcekTabel['jujur'] == 4)
        {
            $varcekTabel = "SB";
        }
        else if ($hasilcekTabel['jujur'] == 3)
        {
            $varcekTabel = "B";
        }
        else
        {
            $varcekTabel = "C";
        }
        if ($rowcekTabel > 0)
        {
            $tampil_jujur = "<select name='jujur[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$hasilcekTabel[jujur]' selected style='display:none'>$varcekTabel</option>";
        }
        else
        {
            if ($hasil_jujur['jumdata'] <= 20 )
            {
                $bobot_jujur = 4;
                $pred_jujur = "SB";
                $tampil_jujur = "<select name='jujur[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$bobot_jujur' selected style='display:none'>$pred_jujur</option>";
            }
            else if ($hasil_jujur['jumdata'] > 40)
            {
                $bobot_jujur = 2;
                $pred_jujur = "C";
                $tampil_jujur = "<select name='jujur[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_jujur' selected style='display:none' class='perilaku'>$pred_jujur</option>";
            }
            else
            {
                $bobot_jujur = 3;
                $pred_jujur = "B";
                $tampil_jujur = "<select name='jujur[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_jujur' selected style='display:none' class='perilaku'>$pred_jujur</option>";
            }
        }
if ($hasil_jujur['jumdata']>0){
$panggil = "Point : ".$hasil_jujur['jumdata'];	
}else{
$panggil = "&nbsp<br>";	
}        		
        $html .= "
<td align=center>
$panggil
$tampil_jujur
<option value='4'>SB</option>
<option value='3'>B</option>
<option value='2'>C</option>
</select></td>";

        //-------------------Bagian Santun Ganjil--------------------------------
        $cari_santun = mysqli_query($connect, "SELECT SUM(skor) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_sikap_kelas
WHERE tb_siswa.nis = tb_sikap_kelas.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_sikap_kelas.tanggal)>6 AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_sikap_kelas.tanggal)='$tapel_awal' AND tb_sikap_kelas.keterangan LIKE 'SSTUN%'");
        $hasil_santun = mysqli_fetch_array($cari_santun);
        $cekTabel = mysqli_query($connect, "SELECT * FROM `tb_sosial` WHERE nis = '$hasil[nis]' AND semester = '$tapel_awal_2'");
        $hasilcekTabel = mysqli_fetch_array($cekTabel);
        $rowcekTabel = mysqli_num_rows($cekTabel);
        if ($hasilcekTabel['santun'] == 4)
        {
            $varcekTabel = "SB";
        }
        else if ($hasilcekTabel['santun'] == 3)
        {
            $varcekTabel = "B";
        }
        else
        {
            $varcekTabel = "C";
        }
        if ($rowcekTabel > 0)
        {
            $tampil_santun = "<select name='santun[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$hasilcekTabel[santun]' selected style='display:none'>$varcekTabel</option>";
        }
        else
        {
            if ($hasil_santun['jumdata'] <= 20)
            {
                $bobot_santun = 4;
                $pred_santun = "SB";
                $tampil_santun = "<select name='santun[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$bobot_santun' selected style='display:none'>$pred_santun</option>";
            }
            else if ($hasil_santun['jumdata'] > 40)
            {
                $bobot_santun = 2;
                $pred_santun = "C";
                $tampil_santun = "<select name='santun[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_santun' selected style='display:none' class='perilaku'>$pred_santun</option>";
            }
            else
            {
                $bobot_santun = 3;
                $pred_santun = "B";
                $tampil_santun = "<select name='santun[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_santun' selected style='display:none' class='perilaku'>$pred_santun</option>";
            }
        }
if ($hasil_santun['jumdata']>0){
$panggil = "Point : ".$hasil_santun['jumdata'];	
}else{
$panggil = "&nbsp<br>";	
}   		
        $html .= "
<td align=center>
$panggil
$tampil_santun
<option value='4'>SB</option>
<option value='3'>B</option>
<option value='2'>C</option>
</select></td>";

        //-------------------Bagian Peduli Ganjil--------------------------------
        $cekTabel = mysqli_query($connect, "SELECT * FROM `tb_sosial` WHERE nis = '$hasil[nis]' AND semester = '$tapel_awal_2'");
        $hasilcekTabel = mysqli_fetch_array($cekTabel);
        $rowcekTabel = mysqli_num_rows($cekTabel);
        if ($hasilcekTabel['peduli'] == 4)
        {
            $varcekTabel = "SB";
        }
        else if ($hasilcekTabel['peduli'] == 3)
        {
            $varcekTabel = "B";
        }
        else
        {
            $varcekTabel = "C";
        }
        if ($rowcekTabel > 0)
        {
            $tampil_peduli = "<select name='peduli[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$hasilcekTabel[peduli]' selected style='display:none'>$varcekTabel</option>";
        }
        else
        {
            $tampil_peduli = "<select name='peduli[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='4' selected>SB</option>";
        }
        $html .= "<td align=center>
<br>
$tampil_peduli
<option value='4'>SB</option>
<option value='3'>B</option>
<option value='2'>C</option>
</select></td>";

        //-------------------Bagian Tanggung Jawab Ganjil--------------------------------
        $cari_tjawab = mysqli_query($connect, "SELECT SUM(skor) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_sikap_kelas
WHERE tb_siswa.nis = tb_sikap_kelas.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_sikap_kelas.tanggal)>6 AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_sikap_kelas.tanggal)='$tapel_awal' AND tb_sikap_kelas.keterangan LIKE 'TJWB%'");
        $hasil_tjawab = mysqli_fetch_array($cari_tjawab);
        $cekTabel = mysqli_query($connect, "SELECT * FROM `tb_sosial` WHERE nis = '$hasil[nis]' AND semester = '$tapel_awal_2'");
        $hasilcekTabel = mysqli_fetch_array($cekTabel);
        $rowcekTabel = mysqli_num_rows($cekTabel);
        if ($hasilcekTabel['tanggungjawab'] == 4)
        {
            $varcekTabel = "SB";
        }
        else if ($hasilcekTabel['tanggungjawab'] == 3)
        {
            $varcekTabel = "B";
        }
        else
        {
            $varcekTabel = "C";
        }
        if ($rowcekTabel > 0)
        {
            $tampil_tjawab = "<select name='tanggungjawab[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$hasilcekTabel[tanggungjawab]' selected style='display:none'>$varcekTabel</option>";
        }
        else
        {
            if ($hasil_tjawab['jumdata'] <= 20)
            {
                $bobot_tjawab = 4;
                $pred_tjawab = "SB";
                $tampil_tjawab = "<select name='tanggungjawab[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$bobot_tjawab' selected style='display:none'>$pred_tjawab</option>";
            }
            else if ($hasil_tjawab['jumdata'] > 40)
            {
                $bobot_tjawab = 2;
                $pred_tjawab = "C";
                $tampil_tjawab = "<select name='tanggungjawab[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_tjawab' selected style='display:none' class='perilaku'>$pred_tjawab</option>";
            }
            else
            {
                $bobot_tjawab = 3;
                $pred_tjawab = "B";
                $tampil_tjawab = "<select name='tanggungjawab[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_tjawab' selected style='display:none' class='perilaku'>$pred_tjawab</option>";
            }
        }
if ($hasil_tjawab['jumdata']>0){
$panggil = "Point : ".$hasil_tjawab['jumdata'];	
}else{
$panggil = "&nbsp<br>";	
} 		
        $html .= "
<td align=center>
$panggil
$tampil_tjawab
<option value='4'>SB</option>
<option value='3'>B</option>
<option value='2'>C</option>
</select></td>";

        //-------------------Bagian Responsif Ganjil--------------------------------
        $cekTabel = mysqli_query($connect, "SELECT * FROM `tb_sosial` WHERE nis = '$hasil[nis]' AND semester = '$tapel_awal_2'");
        $hasilcekTabel = mysqli_fetch_array($cekTabel);
        $rowcekTabel = mysqli_num_rows($cekTabel);
        if ($hasilcekTabel['responsif'] == 4)
        {
            $varcekTabel = "SB";
        }
        else if ($hasilcekTabel['responsif'] == 3)
        {
            $varcekTabel = "B";
        }
        else
        {
            $varcekTabel = "C";
        }
        if ($rowcekTabel > 0)
        {
            $tampil_responsif = "<select name='responsif[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$hasilcekTabel[responsif]' selected style='display:none'>$varcekTabel</option>";
        }
        else
        {
            $tampil_responsif = "<select name='responsif[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='4' selected>SB</option>";
        }
        $html .= "<td align=center>
<br>
$tampil_responsif
<option value='4'>SB</option>
<option value='3'>B</option>
<option value='2'>C</option>
</select></td>";

        //-------------------Bagian Proaktif Ganjil--------------------------------
        $cekTabel = mysqli_query($connect, "SELECT * FROM `tb_sosial` WHERE nis = '$hasil[nis]' AND semester = '$tapel_awal_2'");
        $hasilcekTabel = mysqli_fetch_array($cekTabel);
        $rowcekTabel = mysqli_num_rows($cekTabel);
        if ($hasilcekTabel['proaktif'] == 4)
        {
            $varcekTabel = "SB";
        }
        else if ($hasilcekTabel['proaktif'] == 3)
        {
            $varcekTabel = "B";
        }
        else
        {
            $varcekTabel = "C";
        }
        if ($rowcekTabel > 0)
        {
            $tampil_proaktif = "<select name='proaktif[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$hasilcekTabel[proaktif]' selected style='display:none'>$varcekTabel</option>";
        }
        else
        {
            $tampil_proaktif = "<select name='proaktif[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='4' selected>SB</option>";
        }
        $html .= "<td align=center>
<br>		
$tampil_proaktif
<option value='4'>SB</option>
<option value='3'>B</option>
<option value='2'>C</option>
</select></td>";

        //-------------------Bagian Kesimpulan Ganjil--------------------------------
        $disiplin = $hasilcekTabel['disiplin'];
        $jujur = $hasilcekTabel['jujur'];;
        $santun = $hasilcekTabel['santun'];
        $peduli = $hasilcekTabel['peduli'];
        $tanggungjawab = $hasilcekTabel['tanggungjawab'];
        $responsif = $hasilcekTabel['responsif'];
        $proaktif = $hasilcekTabel['proaktif'];
        $fruit_preferences = ["disiplin" => $disiplin, "jujur" => $jujur, "santun" => $santun, "peduli" => $peduli, "tanggung&nbsp;jawab" => $tanggungjawab, "responsif" => $responsif, "proaktif" => $proaktif];
        //Bagian Predikat
        $dataRaw = $fruit_preferences;
        $countAspek = count(array_keys($dataRaw));
        $countCukup = count(array_keys($dataRaw, "2"));
        $countBaik = count(array_keys($dataRaw, "3"));
        $countSBaik = count(array_keys($dataRaw, "4"));
        if ($countAspek == 0)
        {
            $predikatSosial = "Belum Dinilai";
        }
        else if ($countCukup > 3)
        {
            $bobotSosial = 2;
            $predikatSosial = "Cukup";
        }
        else if ($countSBaik == $countAspek)
        {
            $bobotSosial = 4;
            $predikatSosial = "Sangat Baik";
        }
        else if ($countCukup == 0 && ($countSBaik >= $countBaik))
        {
            $bobotSosial = 4;
            $predikatSosial = "Sangat Baik";
        }
        else
        {
            $bobotSosial = 3;
            $predikatSosial = "Baik";
        }
        arsort($fruit_preferences);
        $sangatbaik = "";
        $baik = "";
        $cukup = "";
        foreach ($fruit_preferences as $person => $preference)
        {
            if ($preference == 4)
            {
                $sangatbaik .= $person . ", ";
                $preference = "Sangat Baik";
            }
            else if ($preference == 3)
            {
                $baik .= $person . ", ";
                $preference = "Baik";
            }
            else
            {
                $cukup .= $person . ", ";
                $preference = "Cukup";
            }
            //$sambung .= $person." = ".$preference."<br>";
            
        }
        if ($baik == "" && $cukup == "")
        {
            $sangatbaik = substr($sangatbaik, 0, strlen($sangatbaik) - 2);
            $variable = $sangatbaik;
            $lastSpace = strrpos($variable, ' '); // 19
            $before = substr($variable, 0, $lastSpace); // 'put returns between'
            $after = substr($variable, $lastSpace); // ' paragraphs' (note the leading whitespace)
            $result = "Menunjukkan sikap sosial antara lain " . $before . ' dan ' . $after . " sangat baik."; //SB Semua
            
        }
        ///////////////////////////BAIK GANJIL///////////////////////////////
        else if ($cukup == "")
        {
            $sangatbaik = substr($sangatbaik, 0, strlen($sangatbaik) - 2);
            $variable = $sangatbaik;
            $lastSpace = strrpos($variable, ' '); // 19
            $before = substr($variable, 0, $lastSpace); // 'put returns between'
            $after = substr($variable, $lastSpace); // ' paragraphs' (note the leading whitespace)
            $beforekoma = substr($before, 0, strlen($before) - 1);
            if ($before == "")
            {
                $result1_temp = "Menunjukkan sikap sosial " . $after . " sangat baik;";
            }
            else if (str_word_count($beforekoma) == 1)
            {
                $result1_temp = "Menunjukkan sikap sosial antara lain " . $beforekoma . ' dan ' . $after . " sangat baik;";
            }
            else
            {
                $result1_temp = "Menunjukkan sikap sosial antara lain " . $before . ' dan ' . $after . " sangat baik;";
            }
            $result1 = $result1_temp;

            //-------------END SB-------------------------
            $baik = substr($baik, 0, strlen($baik) - 2);
            $variable = $baik;
            $lastSpace = strrpos($variable, ' '); // 19
            $before = substr($variable, 0, $lastSpace); // 'put returns between'
            $after = substr($variable, $lastSpace); // ' paragraphs' (note the leading whitespace)
            if ($before == "")
            {
                $result2 = ' sikap ' . $after . ' baik.';
            }
            else
            {
                $before2 = substr($before, 0, strlen($before) - 1);
                $result2 = 'sikap ' . $before2 . ' dan ' . $after . ' baik.';
            }
            $result = $result1 . " " . $result2;
        }
        ///////////////////////CUKUP GANJIL////////////////////////////////
        else
        {
            $sangatbaik = substr($sangatbaik, 0, strlen($sangatbaik) - 2);
            $variable = $sangatbaik;
            $lastSpace = strrpos($variable, ' '); // 19
            $before = substr($variable, 0, $lastSpace); // 'put returns between'
            $after = substr($variable, $lastSpace); // ' paragraphs' (note the leading whitespace)
            $beforekoma = substr($before, 0, strlen($before) - 1);
            if ($before == "")
            {
                $result1_temp = "Menunjukkan sikap sosial " . $after . " sangat baik;";
            }
            else if (str_word_count($beforekoma) == 1)
            {
                $result1_temp = "Menunjukkan sikap sosial antara lain " . $beforekoma . ' dan ' . $after . " sangat baik;";
            }
            else
            {
                $result1_temp = "Menunjukkan sikap sosial antara lain " . $before . ' dan ' . $after . " sangat baik;";
            }
            $result1 = $result1_temp;
            //-------------END SB-------------------------
            $baik = substr($baik, 0, strlen($baik) - 2);
            $variable = $baik;
            $lastSpace = strrpos($variable, ' '); // 19
            $before = substr($variable, 0, $lastSpace); // 'put returns between'
            $after = substr($variable, $lastSpace); // ' paragraphs' (note the leading whitespace)
            if ($before == "" && $after == "")
            {
                $result2 = '';
            }
            else if ($before == "")
            {
                $result2 = ' sikap ' . $after . ' baik;';
            }
            else
            {
                $before2 = substr($before, 0, strlen($before) - 1);
                $result2 = 'sikap ' . $before2 . ' dan ' . $after . ' baik;';
            }
            //------------------END B------------------------------------
            $cukup = substr($cukup, 0, strlen($cukup) - 2);
            $variable = $cukup;
            $lastSpace = strrpos($variable, ' '); // 19
            $before = substr($variable, 0, $lastSpace); // 'put returns between'
            $after = substr($variable, $lastSpace); // ' paragraphs' (note the leading whitespace)
            if ($before == "")
            {
                $result3 = ' serta perlu pembinaan untuk sikap ' . $after . '.';
            }
            else
            {
                $before3 = substr($before, 0, strlen($before) - 1);
                $result3 = ' serta perlu pembinaan untuk sikap ' . $before3 . ' dan ' . $after . '.';

            }
            $result = $result1 . " " . $result2 . " " . $result3;
        }

        $html .= "<td><strong>$predikatSosial</strong></td><td>$result</td>
</tr>";
        //---------------------------------------------------------------------------------------------------------------------------
        
    }
    else
    {
        //-------------------Bagian Disiplin Genap--------------------------------
        $disp_A = mysqli_query($connect, "SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_sikap_kelas
WHERE tb_siswa.nis = tb_sikap_kelas.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_sikap_kelas.tanggal)<7 AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_sikap_kelas.tanggal)='$tapel_akhir' AND (tb_sikap_kelas.keterangan='DISP23' OR tb_sikap_kelas.keterangan='DISP24' OR tb_sikap_kelas.keterangan='DISP30')"); //Point A
        $hasil_disp_A = mysqli_fetch_array($disp_A);
        $disp_B = mysqli_query($connect, "SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_absen WHERE tb_siswa.nis = tb_absen.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_absen.tanggal)<7 AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_absen.tanggal)='$tapel_akhir' AND tb_absen.absen='A'"); //Point B
        $hasil_disp_B = mysqli_fetch_array($disp_B);
        $disp_C = mysqli_query($connect, "SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_sikap_kelas WHERE tb_siswa.nis = tb_sikap_kelas.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_sikap_kelas.tanggal)<7 AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_sikap_kelas.tanggal)='$tapel_akhir' AND (tb_sikap_kelas.keterangan NOT IN ('DISP23','DISP24','DISP30') AND tb_sikap_kelas.keterangan LIKE 'DISP%');"); //Point C
        $hasil_disp_C = mysqli_fetch_array($disp_C);
        if ($hasil_disp_A['jumdata'] < 2)
        {
            $bobot_disp_A = 4;
            $pred_disp_A = "SB";
        }
        else if ($hasil_disp_A['jumdata'] > 3)
        {
            $bobot_disp_A = 2;
            $pred_disp_A = "C";
        }
        else
        {
            $bobot_disp_A = 3;
            $pred_disp_A = "B";
        }
        if ($hasil_disp_B['jumdata'] < 1)
        {
            $bobot_disp_B = 4;
            $pred_disp_B = "SB";
        }
        else if ($hasil_disp_B['jumdata'] > 1)
        {
            $bobot_disp_B = 2;
            $pred_disp_B = "C";
        }
        else
        {
            $bobot_disp_B = 3;
            $pred_disp_B = "B";
        }
        if ($hasil_disp_C['jumdata'] < 3)
        {
            $bobot_disp_C = 4;
            $pred_disp_C = "SB";
        }
        else if ($hasil_disp_C['jumdata'] > 4)
        {
            $bobot_disp_C = 2;
            $pred_disp_C = "C";
        }
        else
        {
            $bobot_disp_C = 3;
            $pred_disp_C = "B";
        }
        $rekap_disp = ["$pred_disp_A", "$pred_disp_B", "$pred_disp_C"];
        $hitung_disp_SB = count(array_keys($rekap_disp, "SB"));
        $hitung_disp_C = count(array_keys($rekap_disp, "C"));
        $cekTabel = mysqli_query($connect, "SELECT * FROM `tb_sosial` WHERE nis = '$hasil[nis]' AND semester = '$tapel_akhir_2'");
        $hasilcekTabel = mysqli_fetch_array($cekTabel);
        $rcekTabel = mysqli_query($connect, "SELECT COUNT(*) AS jumdata FROM `tb_sosial` WHERE nis = '$hasil[nis]' AND semester = '$tapel_akhir_2'");
        $rowcekTabel = mysqli_fetch_array($rcekTabel);
        if ($hasilcekTabel['disiplin'] == 4)
        {
            $varcekTabel = "SB";
        }
        else if ($hasilcekTabel['disiplin'] == 3)
        {
            $varcekTabel = "B";
        }
        else
        {
            $varcekTabel = "C";
        }
        if ($rowcekTabel['jumdata'] > 0)
        {
            $tampil_disp = "<select name='disiplin[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$hasilcekTabel[disiplin]' selected style='display:none'>$varcekTabel</option>";
        }
        else
        {
            if ($hitung_disp_SB == 3)
            {
                $pred_disp = "SB";
                $bobot_disp = 4;
                $tampil_disp = "<select name='disiplin[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$bobot_disp' selected style='display:none'>$pred_disp</option>";
            }
            else if ($hitung_disp_C > 1)
            {
                $pred_disp = "C";
                $bobot_disp = 2;
                $tampil_disp = "<select name='disiplin[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_disp' selected style='display:none' class='perilaku'>$pred_disp</option>";
            }
            else
            {
                $pred_disp = "B";
                $bobot_disp = 3;
                $tampil_disp = "<select name='disiplin[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_disp' selected style='display:none' class='perilaku'>$pred_disp</option>";
            }
        }
        $html .= "
<td width='10%' align='center' style='border:none; border-bottom: 1px solid black;'>
Aspek A = $pred_disp_A<br>
Aspek B = $pred_disp_B<br>
Aspek C = $pred_disp_C<br>
</td>
<td style='border:none; border-bottom: 1px solid black;'>
$tampil_disp
<option value='4'>SB</option>
<option value='3'>B</option>
<option value='2'>C</option>
</select></td>";
        //-------------------Bagian Jujur Genap--------------------------------
        $cari_jujur = mysqli_query($connect, "SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_sikap_kelas
WHERE tb_siswa.nis = tb_sikap_kelas.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_sikap_kelas.tanggal)<7 AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_sikap_kelas.tanggal)='$tapel_akhir' AND tb_sikap_kelas.keterangan LIKE 'JJUR%'");
        $hasil_jujur = mysqli_fetch_array($cari_jujur);
        $cekTabel = mysqli_query($connect, "SELECT * FROM `tb_sosial` WHERE nis = '$hasil[nis]' AND semester = '$tapel_akhir_2'");
        $hasilcekTabel = mysqli_fetch_array($cekTabel);

        $rowcekTabel = mysqli_num_rows($cekTabel);
        if ($hasilcekTabel['jujur'] == 4)
        {
            $varcekTabel = "SB";
        }
        else if ($hasilcekTabel['jujur'] == 3)
        {
            $varcekTabel = "B";
        }
        else
        {
            $varcekTabel = "C";
        }
        if ($rowcekTabel > 0)
        {
            $tampil_jujur = "<select name='jujur[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$hasilcekTabel[jujur]' selected style='display:none'>$varcekTabel</option>";
        }
        else
        {
            if ($hasil_jujur['jumdata'] < 3)
            {
                $bobot_jujur = 4;
                $pred_jujur = "SB";
                $tampil_jujur = "<select name='jujur[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$bobot_jujur' selected style='display:none'>$pred_jujur</option>";
            }
            else if ($hasil_jujur['jumdata'] > 4)
            {
                $bobot_jujur = 2;
                $pred_jujur = "C";
                $tampil_jujur = "<select name='jujur[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_jujur' selected style='display:none' class='perilaku'>$pred_jujur</option>";
            }
            else
            {
                $bobot_jujur = 3;
                $pred_jujur = "B";
                $tampil_jujur = "<select name='jujur[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_jujur' selected style='display:none' class='perilaku'>$pred_jujur</option>";
            }
        }
        $html .= "
<td align=center>
$tampil_jujur
<option value='4'>SB</option>
<option value='3'>B</option>
<option value='2'>C</option>
</select></td>";

        //-------------------Bagian Santun Genap--------------------------------
        $cari_santun = mysqli_query($connect, "SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_sikap_kelas
WHERE tb_siswa.nis = tb_sikap_kelas.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_sikap_kelas.tanggal)<7 AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_sikap_kelas.tanggal)='$tapel_akhir' AND tb_sikap_kelas.keterangan LIKE 'SSTUN%'");
        $hasil_santun = mysqli_fetch_array($cari_santun);
        $cekTabel = mysqli_query($connect, "SELECT * FROM `tb_sosial` WHERE nis = '$hasil[nis]' AND semester = '$tapel_akhir_2'");
        $hasilcekTabel = mysqli_fetch_array($cekTabel);
        $rowcekTabel = mysqli_num_rows($cekTabel);
        if ($hasilcekTabel['santun'] == 4)
        {
            $varcekTabel = "SB";
        }
        else if ($hasilcekTabel['santun'] == 3)
        {
            $varcekTabel = "B";
        }
        else
        {
            $varcekTabel = "C";
        }
        if ($rowcekTabel > 0)
        {
            $tampil_santun = "<select name='santun[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$hasilcekTabel[santun]' selected style='display:none'>$varcekTabel</option>";
        }
        else
        {
            if ($hasil_santun['jumdata'] < 3)
            {
                $bobot_santun = 4;
                $pred_santun = "SB";
                $tampil_santun = "<select name='santun[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$bobot_santun' selected style='display:none'>$pred_santun</option>";
            }
            else if ($hasil_santun['jumdata'] > 4)
            {
                $bobot_santun = 2;
                $pred_santun = "C";
                $tampil_santun = "<select name='santun[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_santun' selected style='display:none' class='perilaku'>$pred_santun</option>";
            }
            else
            {
                $bobot_santun = 3;
                $pred_santun = "B";
                $tampil_santun = "<select name='santun[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_santun' selected style='display:none' class='perilaku'>$pred_santun</option>";
            }
        }
        $html .= "
<td align=center>
$tampil_santun
<option value='4'>SB</option>
<option value='3'>B</option>
<option value='2'>C</option>
</select></td>";

        //-------------------Bagian Peduli Genap--------------------------------
        $cekTabel = mysqli_query($connect, "SELECT * FROM `tb_sosial` WHERE nis = '$hasil[nis]' AND semester = '$tapel_akhir_2'");
        $hasilcekTabel = mysqli_fetch_array($cekTabel);
        $rowcekTabel = mysqli_num_rows($cekTabel);
        if ($hasilcekTabel['peduli'] == 4)
        {
            $varcekTabel = "SB";
        }
        else if ($hasilcekTabel['peduli'] == 3)
        {
            $varcekTabel = "B";
        }
        else
        {
            $varcekTabel = "C";
        }
        if ($rowcekTabel > 0)
        {
            $tampil_peduli = "<select name='peduli[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$hasilcekTabel[peduli]' selected style='display:none'>$varcekTabel</option>";
        }
        else
        {
            $tampil_peduli = "<select name='peduli[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='4' selected>SB</option>";
        }
        $html .= "<td align=center>
$tampil_peduli
<option value='4'>SB</option>
<option value='3'>B</option>
<option value='2'>C</option>
</select></td>";

        //-------------------Bagian Tanggung Jawab Genap--------------------------------
        $cari_tjawab = mysqli_query($connect, "SELECT COUNT(*) AS jumdata FROM tb_siswa_detail,tb_siswa,tb_sikap_kelas
WHERE tb_siswa.nis = tb_sikap_kelas.nis AND tb_siswa_detail.nis=tb_siswa.nis AND kodekelas='$kelas' AND Month(tb_sikap_kelas.tanggal)<7 AND tb_siswa.nis='$hasil[nis]' AND YEAR(tb_sikap_kelas.tanggal)='$tapel_akhir' AND tb_sikap_kelas.keterangan LIKE 'TJWB%'");
        $hasil_tjawab = mysqli_fetch_array($cari_tjawab);
        $cekTabel = mysqli_query($connect, "SELECT * FROM `tb_sosial` WHERE nis = '$hasil[nis]' AND semester = '$tapel_akhir_2'");
        $hasilcekTabel = mysqli_fetch_array($cekTabel);
        $rowcekTabel = mysqli_num_rows($cekTabel);
        if ($hasilcekTabel['tanggungjawab'] == 4)
        {
            $varcekTabel = "SB";
        }
        else if ($hasilcekTabel['tanggungjawab'] == 3)
        {
            $varcekTabel = "B";
        }
        else
        {
            $varcekTabel = "C";
        }
        if ($rowcekTabel > 0)
        {
            $tampil_tjawab = "<select name='tanggungjawab[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$hasilcekTabel[tanggungjawab]' selected style='display:none'>$varcekTabel</option>";
        }
        else
        {
            if ($hasil_tjawab['jumdata'] < 3)
            {
                $bobot_tjawab = 4;
                $pred_tjawab = "SB";
                $tampil_tjawab = "<select name='tanggungjawab[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$bobot_tjawab' selected style='display:none'>$pred_tjawab</option>";
            }
            else if ($hasil_tjawab['jumdata'] > 4)
            {
                $bobot_tjawab = 2;
                $pred_tjawab = "C";
                $tampil_tjawab = "<select name='tanggungjawab[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_tjawab' selected style='display:none' class='perilaku'>$pred_tjawab</option>";
            }
            else
            {
                $bobot_tjawab = 3;
                $pred_tjawab = "B";
                $tampil_tjawab = "<select name='tanggungjawab[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;' class='perilaku'>
<option value='$bobot_tjawab' selected style='display:none' class='perilaku'>$pred_tjawab</option>";
            }
        }
        $html .= "
<td align=center>
$tampil_tjawab
<option value='4'>SB</option>
<option value='3'>B</option>
<option value='2'>C</option>
</select></td>";

        //-------------------Bagian Responsif Genap--------------------------------
        $cekTabel = mysqli_query($connect, "SELECT * FROM `tb_sosial` WHERE nis = '$hasil[nis]' AND semester = '$tapel_akhir_2'");
        $hasilcekTabel = mysqli_fetch_array($cekTabel);
        $rowcekTabel = mysqli_num_rows($cekTabel);
        if ($hasilcekTabel['responsif'] == 4)
        {
            $varcekTabel = "SB";
        }
        else if ($hasilcekTabel['responsif'] == 3)
        {
            $varcekTabel = "B";
        }
        else
        {
            $varcekTabel = "C";
        }
        if ($rowcekTabel > 0)
        {
            $tampil_responsif = "<select name='responsif[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$hasilcekTabel[responsif]' selected style='display:none'>$varcekTabel</option>";
        }
        else
        {
            $tampil_responsif = "<select name='responsif[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='4' selected>SB</option>";
        }
        $html .= "<td align=center>
$tampil_responsif
<option value='4'>SB</option>
<option value='3'>B</option>
<option value='2'>C</option>
</select></td>";

        //-------------------Bagian Proaktif Genap--------------------------------
        $cekTabel = mysqli_query($connect, "SELECT * FROM `tb_sosial` WHERE nis = '$hasil[nis]' AND semester = '$tapel_akhir_2'");
        $hasilcekTabel = mysqli_fetch_array($cekTabel);
        $rowcekTabel = mysqli_num_rows($cekTabel);
        if ($hasilcekTabel['proaktif'] == 4)
        {
            $varcekTabel = "SB";
        }
        else if ($hasilcekTabel['proaktif'] == 3)
        {
            $varcekTabel = "B";
        }
        else
        {
            $varcekTabel = "C";
        }
        if ($rowcekTabel > 0)
        {
            $tampil_proaktif = "<select name='proaktif[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='$hasilcekTabel[proaktif]' selected style='display:none'>$varcekTabel</option>";
        }
        else
        {
            $tampil_proaktif = "<select name='proaktif[]' style='border-radius:3px;margin-top:5px;margin-bottom:5px;height:35px;margin-left:5px;margin-right:5px;'>
<option value='4' selected>SB</option>";
        }
        $html .= "<td align=center>
$tampil_proaktif
<option value='4'>SB</option>
<option value='3'>B</option>
<option value='2'>C</option>
</select></td>";

        //-------------------Bagian Kesimpulan Genap--------------------------------
        $disiplin = $hasilcekTabel['disiplin'];
        $jujur = $hasilcekTabel['jujur'];
        $santun = $hasilcekTabel['santun'];
        $peduli = $hasilcekTabel['peduli'];
        $tanggungjawab = $hasilcekTabel['tanggungjawab'];
        $responsif = $hasilcekTabel['responsif'];
        $proaktif = $hasilcekTabel['proaktif'];
        $fruit_preferences = ["disiplin" => $disiplin, "jujur" => $jujur, "santun" => $santun, "peduli" => $peduli, "tanggung&nbsp;jawab" => $tanggungjawab, "responsif" => $responsif, "proaktif" => $proaktif];
        //Bagian Predikat
        $dataRaw = $fruit_preferences;
        $countAspek = count(array_keys($dataRaw));
        $countCukup = count(array_keys($dataRaw, "2"));
        $countBaik = count(array_keys($dataRaw, "3"));
        $countSBaik = count(array_keys($dataRaw, "4"));
        if ($countAspek == 0)
        {
            $predikatSosial = "Belum Dinilai";
        }
        else if ($countCukup > 3)
        {
            $bobotSosial = 2;
            $predikatSosial = "Cukup";
        }
        else if ($countSBaik == $countAspek)
        {
            $bobotSosial = 4;
            $predikatSosial = "Sangat Baik";
        }
        else if ($countCukup == 0 && ($countSBaik >= $countBaik))
        {
            $bobotSosial = 4;
            $predikatSosial = "Sangat Baik";
        }
        else
        {
            $bobotSosial = 3;
            $predikatSosial = "Baik";
        }
        arsort($fruit_preferences);
        $sangatbaik = "";
        $baik = "";
        $cukup = "";
        foreach ($fruit_preferences as $person => $preference)
        {
            if ($preference == 4)
            {
                $sangatbaik .= $person . ", ";
                $preference = "Sangat Baik";
            }
            else if ($preference == 3)
            {
                $baik .= $person . ", ";
                $preference = "Baik";
            }
            else
            {
                $cukup .= $person . ", ";
                $preference = "Cukup";
            }
            //$sambung .= $person." = ".$preference."<br>";
            
        }
        if ($baik == "" && $cukup == "")
        {
            $sangatbaik = substr($sangatbaik, 0, strlen($sangatbaik) - 2);
            $variable = $sangatbaik;
            $lastSpace = strrpos($variable, ' '); // 19
            $before = substr($variable, 0, $lastSpace); // 'put returns between'
            $after = substr($variable, $lastSpace); // ' paragraphs' (note the leading whitespace)
            $result = "Menunjukkan sikap sosial antara lain " . $before . ' dan ' . $after . " sangat baik."; //SB Semua
            
        }
        ///////////////////////////BAIK Genap///////////////////////////////
        else if ($cukup == "")
        {
            $sangatbaik = substr($sangatbaik, 0, strlen($sangatbaik) - 2);
            $variable = $sangatbaik;
            $lastSpace = strrpos($variable, ' '); // 19
            $before = substr($variable, 0, $lastSpace); // 'put returns between'
            $after = substr($variable, $lastSpace); // ' paragraphs' (note the leading whitespace)
            $beforekoma = substr($before, 0, strlen($before) - 1);
            if ($before == "")
            {
                $result1_temp = "Menunjukkan sikap sosial " . $after . " sangat baik;";
            }
            else if (str_word_count($beforekoma) == 1)
            {
                $result1_temp = "Menunjukkan sikap sosial antara lain " . $beforekoma . ' dan ' . $after . " sangat baik;";
            }
            else
            {
                $result1_temp = "Menunjukkan sikap sosial antara lain " . $before . ' dan ' . $after . " sangat baik;";
            }
            $result1 = $result1_temp;

            //-------------END SB-------------------------
            $baik = substr($baik, 0, strlen($baik) - 2);
            $variable = $baik;
            $lastSpace = strrpos($variable, ' '); // 19
            $before = substr($variable, 0, $lastSpace); // 'put returns between'
            $after = substr($variable, $lastSpace); // ' paragraphs' (note the leading whitespace)
            if ($before == "")
            {
                $result2 = ' sikap ' . $after . ' baik.';
            }
            else
            {
                $before2 = substr($before, 0, strlen($before) - 1);
                $result2 = 'sikap ' . $before2 . ' dan ' . $after . ' baik.';
            }
            $result = $result1 . " " . $result2;
        }
        ///////////////////////CUKUP Genap////////////////////////////////
        else
        {
            $sangatbaik = substr($sangatbaik, 0, strlen($sangatbaik) - 2);
            $variable = $sangatbaik;
            $lastSpace = strrpos($variable, ' '); // 19
            $before = substr($variable, 0, $lastSpace); // 'put returns between'
            $after = substr($variable, $lastSpace); // ' paragraphs' (note the leading whitespace)
            $beforekoma = substr($before, 0, strlen($before) - 1);
            if ($before == "")
            {
                $result1_temp = "Menunjukkan sikap sosial " . $after . " sangat baik;";
            }
            else if (str_word_count($beforekoma) == 1)
            {
                $result1_temp = "Menunjukkan sikap sosial antara lain " . $beforekoma . ' dan ' . $after . " sangat baik;";
            }
            else
            {
                $result1_temp = "Menunjukkan sikap sosial antara lain " . $before . ' dan ' . $after . " sangat baik;";
            }
            $result1 = $result1_temp;
            //-------------END SB-------------------------
            $baik = substr($baik, 0, strlen($baik) - 2);
            $variable = $baik;
            $lastSpace = strrpos($variable, ' '); // 19
            $before = substr($variable, 0, $lastSpace); // 'put returns between'
            $after = substr($variable, $lastSpace); // ' paragraphs' (note the leading whitespace)
            if ($before == "" && $after == "")
            {
                $result2 = '';
            }
            else if ($before == "")
            {
                $result2 = ' sikap ' . $after . ' baik;';
            }
            else
            {
                $before2 = substr($before, 0, strlen($before) - 1);
                $result2 = 'sikap ' . $before2 . ' dan ' . $after . ' baik;';
            }
            //------------------END B------------------------------------
            $cukup = substr($cukup, 0, strlen($cukup) - 2);
            $variable = $cukup;
            $lastSpace = strrpos($variable, ' '); // 19
            $before = substr($variable, 0, $lastSpace); // 'put returns between'
            $after = substr($variable, $lastSpace); // ' paragraphs' (note the leading whitespace)
            if ($before == "")
            {
                $result3 = ' serta perlu pembinaan untuk sikap ' . $after . '.';
            }
            else
            {
                $before3 = substr($before, 0, strlen($before) - 1);
                $result3 = ' serta perlu pembinaan untuk sikap ' . $before3 . ' dan ' . $after . '.';

            }
            $result = $result1 . " " . $result2 . " " . $result3;
        }

        $html .= "<td><strong>$predikatSosial</strong></td><td>$result</td>
</tr>";
        //---------------------------------------------------------------------------------------------------------------------------
        
    }
}
$html .= "<tr><td colspan=14>&nbsp;</td></tr><tr><td colspan='14' align='center'><input type='submit' class='btn btn-outline-success btn-lg btn-block' value='Simpan Data'></td></tr>";
///////////////////////////////////////////////////////////////
$html .= "</form></table><div class=line></div>";
$callback = array(
    'data_perilaku' => $html
);
echo json_encode($callback);
?>
