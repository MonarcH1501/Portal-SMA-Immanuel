<?php
include "../conn.php";
$no = 1;
$data = mysqli_query(
    $connect,
    " select 
											kodeprestasi,
											namaprestasi,
											jenis,
											juara,
											tingkatprestasi,
											kodeguru,nis,namafoto,tanggal,tahunpelajaran
									  from 
									  tb_prestasi 
									  where kodeprestasi = '$_POST[kodeprestasi]'"
);
$row = mysqli_fetch_array($data);
?>
						<div class="form-group">
							<label>Tanggal</label><br>
							<input class="form-control" id="tanggal" name="tanggal" value="<?php echo date(
           "Y-m-d"
       ); ?>" hidden>
                            <label>
							<?php
       $datepicker = date("Y-m-d");
       function ubahTanggal($datepicker)
       {
           $pisah = explode("-", $datepicker);
           $bulan = $pisah[1];
           $bulan_indo = [
               "01" => "Januari",
               "02" => "Februari",
               "03" => "Maret",
               "04" => "April",
               "05" => "Mei",
               "06" => "Juni",
               "07" => "Juli",
               "08" => "Agustus",
               "09" => "September",
               "10" => "Oktober",
               "11" => "November",
               "12" => "Desember",
           ];
           $konversi = $bulan_indo[$bulan];
           $array = [$pisah[2], $konversi, $pisah[0]];
           $satukan = implode(" ", $array);
           return $satukan;
       }
       $tanggal_cari = ubahTanggal($datepicker);
       echo $tanggal_cari;
       ?>
                            </label>
						</div>
						<div class="form-group">
							<label>Tahun Pelajaran</label><br>
							<input class="form-control" id="tapel" name="tapel" value="<?php echo $_SESSION[
           "tahunpelajaran"
       ]; ?>" hidden>
							<input class="form-control" id="kodeprestasi" name="kodeprestasi" value="<?php echo $row[
           "kodeprestasi"
       ]; ?>" hidden>
                 			<label><?php echo $semester .
                        " " .
                        $tapel_global; ?></label>
						</div>	                        	
						<div class="form-group">
							<label>Nama Perlombaan</label>
                            <input class="form-control" id="nama" name="nama" placeholder="Masukkan Nama Perlombaan" value="<?php echo $row[
                                "namaprestasi"
                            ]; ?>" required>
						</div>
						<div class="form-group">
						<label>Jenis Perlombaan</label>
                        <div class="radio">
                        <label>
						<input type="radio" name="jenis" value="akademik" <?php if (
          $row["jenis"] == "akademik"
      ) { ?> checked <?php } ?>>Akademik
						</label>
						</div>
						<div class="radio">
						<label>
						<input type="radio" name="jenis" value="non-akademik" <?php if (
          $row["jenis"] == "non-akademik"
      ) { ?> checked <?php } ?>>Non - Akademik
                        </label>
                        </div></div>                        
						<div class="form-group">
							<label>Tingkat Perlombaan</label>
                            <select name="tingkat" id="tingkat" class="form-control" required>
                            <option value="<?php echo $row[
                                "tingkatprestasi"
                            ]; ?>" style="display:none" selected="selected"><?php echo $row[
    "tingkatprestasi"
]; ?></option>
                            <option value="Kota / Kabupaten">Kota / Kabupaten</option>
                            <option value="Provinsi">Provinsi</option>
                            <option value="Nasional">Nasional</option>
                            <option value="Internasional">Internasional</option>                            
                            </select>
						</div>
						<div class="form-group">
							<label>Hasil Perlombaan</label>
                            <select name="juara" id="juara" class="form-control" required>
                            <option value="<?php echo $row[
                                "juara"
                            ]; ?>" style="display:none" selected="selected"><?php if (
    $row["juara"] == "Juara"
) {
    echo "Peringkat I";
} else {
    echo $row["juara"];
} ?></option>
                            <option value="Peringkat I">Peringkat I</option>
                            <option value="Peringkat II">Peringkat II</option>
                            <option value="Peringkat III">Peringkat III</option>
                            <option value="Peringkat Harapan I">Peringkat Harapan I</option>
                            <option value="Peringkat Harapan II">Peringkat Harapan II</option>
                            <option value="Peringkat Harapan III">Peringkat Harapan III</option>
                            <option value="Top 10">Peringkat 10 Besar</option>
                            <option value="Top 15">Peringkat 15 Besar</option>
                            <option value="Top 20">Peringkat 20 Besar</option>
                            <option value="Top 25">Peringkat 25 Besar</option>
                            <option value="Top 30">Peringkat 30 Besar</option>
                            <option value="Top 35">Peringkat 35 Besar</option>
                            <option value="Top 40">Peringkat 40 Besar</option>
                            <option value="Top 45">Peringkat 45 Besar</option>
                            <option value="Top 50">Peringkat 50 Besar</option>
                            <option value="Top 100">Peringkat 100 Besar</option>
                            <option value="Peserta">Peserta Lomba</option>
							<option value="Lolos">Lolos Seleksi</option>	
							<option value="Favorit">Juara Favorit</option>								
							<option value="1st Speaker">1st Speaker</option>								
							<option value="2nd Speaker">2nd Speaker</option>								
							<option value="3rd Speaker">3rd Speaker</option>								
                            </select>
						</div>                                                       
						<div class="form-group">
							<label>Guru Pembina</label><br>
							<input class="form-control" id="guru" name="guru" value="<?php echo $_SESSION[
           "username"
       ]; ?>" hidden>
                            <label><?php
                            $guru = $_SESSION["username"];
                            $sql = mysqli_query(
                                $conn,
                                "SELECT jeniskelamin,nama FROM tb_guru WHERE lower='$guru'"
                            );
                            $gelar = mysqli_fetch_array($sql);
                            echo $gelar["nama"];
                            ?>
                            </label>
						</div>
						<div class="form-group">
							<label>Peserta Didik</label>
							<select name="pesertadidik[]" multiple="multiple" id="peserta_didik" style="width:100%" required>
								<?php
        $sql_grup = mysqli_query(
            $conn,
            "SELECT DISTINCT tb_siswa_detail.kodekelas FROM tb_siswa_detail where tahunpelajaran='$tapel_global'"
        );
        while ($grup = mysqli_fetch_array($sql_grup)) {
            $grupkelas = $grup["kodekelas"]; ?>
                                <optgroup disabled label="<?php echo "--- " .
                                    $grupkelas .
                                    " ---"; ?>"></optgroup>
                                <?php
                                $prestasi = $row["kodeprestasi"];
                                //$cari = mysqli_fetch_array(mysqli_query($connect, "SELECT tb_prestasi.nis FROM tb_prestasi WHERE kodeprestasi='$prestasi'"));
                                //$tes = explode(",",$cari['nis']);

                                $cari = mysqli_fetch_array(
                                    mysqli_query(
                                        $connect,
                                        "SELECT tb_prestasi.nis FROM tb_prestasi WHERE kodeprestasi='$prestasi'"
                                    )
                                );
                                $tes = explode(",", $cari["nis"]);
                                $grup_siswa = mysqli_query(
                                    $connect,
                                    "SELECT tb_siswa_detail.kodekelas,tb_siswa.nis,tb_siswa.nama FROM tb_siswa JOIN tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas = '$grupkelas' AND tb_siswa_detail.tahunpelajaran = '$tapel_global'"
                                );
                                while (
                                    $siswa = mysqli_fetch_array($grup_siswa)
                                ) {
                                    foreach ($tes as $tes2) {
                                        if ($tes2 == $siswa["nis"]) { ?>
								<option value="<?php echo $tes2; ?>" selected="selected"><?php echo $siswa[
    "nama"
]; ?></option>
								<?php } // end if
                                    } //end foreach
                                }
                                foreach ($tes as &$val) {
                                    $val = "'" . $val . "'";
                                }
                                $exclude = implode(",", $tes);
                                $grup_siswa2 = mysqli_query(
                                    $connect,
                                    "SELECT tb_siswa_detail.kodekelas,tb_siswa.nis,tb_siswa.nama FROM tb_siswa JOIN tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas = '$grupkelas' AND tb_siswa.nis NOT IN ($exclude) AND tb_siswa_detail.tahunpelajaran = '$tapel_global'"
                                );
                                while (
                                    $siswa2 = mysqli_fetch_array($grup_siswa2)
                                ) { ?>
                                <option value="<?php echo $siswa2[
                                    "nis"
                                ]; ?>"><?php echo $siswa2["nama"]; ?></option>
								<?php } //end while grup siswa

        }

//end while optgroup
?>
                            </select>
						</div>
                       	<br />
                        <div class="form-group">
                        <table>
                        <tr>
                        <td>
                        <label>Dokumentasi</label>
						</td>
                        <td rowspan="4">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                        <td rowspan="4"><input type="hidden" name="fotolama" value="<?php echo $row[
                            "namafoto"
                        ]; ?>" id="fotolama"/><img src="../uploads/<?php echo $row[
    "namafoto"
]; ?>" alt="<?php echo $row["namaprestasi"]; ?>" style="
box-shadow:0 0 0 5px #999, 0 0 0 10px #333; border-radius:4px;" width="200px" height="160px"/></td>                                                
                        </tr>
                        <tr>
                        <td>
                        <style>
						.custom-file-upload {
   						background:#03A595;
						color:#FFFFFF;
						border: 1px solid #ccc;
    					display: inline-block;
    					padding: 6px 12px;
    					cursor: pointer; 
						border-radius:4px;
						}
                        </style>   
                        <label for="dokum" class="custom-file-upload">
                        <i class="fas fa-cloud-upload-alt"></i> Browse . . .
                        </label>
                        <input id="dokum" name="dokum" type="file" style="display:none;">
                        <label id="file-name"></label>                        
                        </td>
                        </tr>
                        <tr>
                        <td>
                        <label style="font-size:14px"><i>Foto Maks. 2MB (Ekstensi .png atau .jpg)</i></label>
						</td>
                        </tr>
              			<tr>
                        <td>&nbsp;</td>
                        </tr>
                        </div>							

<script type="text/javascript">
    $('#peserta_didik').select2({
        dropdownParent: $('#modal-edit')
    });
	var $exampleMulti = $("#peserta_didik").select2();
	$("#hapus").on("click", function () {
    $exampleMulti.val(null).trigger("change");
	});
	$("#dokum").change(function(){
  $("#file-name").text(this.files[0].name);
});
</script>   
                     

