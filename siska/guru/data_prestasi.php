	<table border="1" width="100%">
		<tr align="center">
			<th width="2%">
				No 
			</th>
			<th>
				Tanggal
			</th>            
			<th width="15%">
				Nama Lomba
			</th>
			<th width="6%">
				Jenis Lomba
			</th>
			<th width="9%">
				Tingkat Lomba
			</th>
			<th width="5%">
				Prestasi
			</th>
			<th>
				Peserta Didik
			</th>
            <th width="4%">
				Foto
			</th>
            <th width="7%">
				Aksi
			</th>
		</tr>
			<?php
   include "../conn.php";
   include "../tanggal.php";
   $kodeguru = mysqli_query(
       $connect,
       "SELECT tb_guru.kodeguru FROM tb_user INNER JOIN tb_guru ON tb_user.username = tb_guru.lower WHERE tb_user.username = '$_SESSION[username]'"
   );
   $datakodeguru = mysqli_fetch_array($kodeguru);
   $data_guru = mysqli_query(
       $mysqli,
       "SELECT tb_guru.kodeguru, tb_guru.nama FROM tb_guru where kodeguru='$datakodeguru[kodeguru]';"
   );
   $daftarguru = mysqli_fetch_array($data_guru);
   $guru = $daftarguru["kodeguru"];
   $no = 1;
   $data = mysqli_query(
       $connect,
       "SELECT DISTINCT kodeprestasi,namaprestasi,jenis,juara,tingkatprestasi,namafoto,tanggal FROM `tb_prestasi` WHERE kodeguru='$guru' AND tahunpelajaran = '$tapel_global'"
   );
   while ($row = mysqli_fetch_array($data)) { ?>
		<tr>
			<td align="center">
				<?php echo $no++; ?>
			</td>
			<td style="padding-left:5px;">
				<?php
    $tanggal = $row["tanggal"];
    $pecah_tgl = explode("-", $tanggal);
    $thn = $pecah_tgl[0];
    $bln = $pecah_tgl[1];
    $tgl = $pecah_tgl[2];
    echo $tgl . "<br>" . $bulan_indo[$bln] . "<br>" . $thn;
    ?>
			</td>
			<td style="padding-left:5px; padding-right:5px">
			<?php echo $row["namaprestasi"]; ?>
			</td>
			<td align="center" style="padding-left:5px;">
			<?php
   if ($row["jenis"] == "akademik") {
       $prestasi = "Akademik";
   } else {
       $prestasi = "Non - Akademik";
   }
   echo $prestasi;
   ?>
			</td>
			<td style="padding-left:5px">
				<?php echo $row["tingkatprestasi"]; ?>
			</td>
			<td align="center">
				<?php echo $row["juara"]; ?>
			</td>
			<td style="padding-left:5px;">
				<?php
    $prestasi = $row["kodeprestasi"];
    $cari = mysqli_fetch_array(
        mysqli_query(
            $connect,
            "SELECT tb_prestasi.nis FROM tb_prestasi WHERE kodeprestasi='$prestasi'"
        )
    );
    $tes = explode(",", $cari["nis"]);
    foreach ($tes as $tes2) {
        $cari = mysqli_fetch_array(
            mysqli_query(
                $connect,
                "SELECT tb_siswa.nama,tb_siswa_detail.kodekelas FROM tb_siswa JOIN tb_siswa_detail WHERE tb_siswa.nis='$tes2' and tb_siswa_detail.nis=tb_siswa.nis and tahunpelajaran = '$tapel_global'"
            )
        );
        $nama = explode(" ", $cari["nama"]);
        if (count($nama) == 1) {
            $tampil = $cari["nama"];
        } elseif (count($nama) == 2) {
            $tampil = $nama[0] . " " . $nama[1][0] . ".";
        } else {
            $depan = $nama[0];
            $tengah = $nama[1][0] . ". ";
            $belakang = $nama[2][0] . ". ";
            if (isset($nama[3][0])) {
                $belakang2 = $nama[3][0] . ". ";
            } else {
                $belakang2 = "";
            }
            if (isset($nama[4][0])) {
                $belakang3 = $nama[4][0] . ". ";
            } else {
                $belakang3 = "";
            }
            if (isset($nama[5][0])) {
                $belakang4 = $nama[5][0] . ". ";
            } else {
                $belakang4 = "";
            }
            if (isset($nama[6][0])) {
                $belakang5 = $nama[6][0] . ". ";
            } else {
                $belakang5 = "";
            }
            if (isset($nama[7][0])) {
                $belakang6 = $nama[7][0] . ". ";
            } else {
                $belakang6 = "";
            }
            $tampil =
                $depan .
                " " .
                $tengah .
                " " .
                $belakang .
                $belakang2 .
                $belakang3 .
                $belakang4 .
                $belakang5 .
                $belakang6;
        }
        echo "- " . $tampil . " (" . $cari["kodekelas"] . ")" . "<br>";
    }
    ?>
			</td>
			<td align="center">
			<a href="#" id="view" data-id="<?php echo $row[
       "kodeprestasi"
   ]; ?>">Lihat<br />Foto</a>
			</td>                                    
			<td align="center">
				<a href="#" id="edit" data-id="<?php echo $row[
        "kodeprestasi"
    ]; ?>"><img src="../images/pencil.png" width="40%" height="40px" title="Edit"></</a> |
				<a href="hapus_prestasi.php?kodeprestasi=<?= $row[
        "kodeprestasi"
    ] ?>" onclick="return confirm('Yakin Menghapus Data?')" id="hapus"><img src="../images/trash.png" width="40%" height="40px" title="Hapus Data"></a> 
			</td>
		</tr>
		<?php }
   ?>
	</table>