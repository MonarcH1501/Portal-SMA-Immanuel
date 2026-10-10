<?php
require "../conn.php";
include "../tanggal.php";
if (isset($_SESSION["status"]) != "login") {
    echo "<script type='text/javascript'>alert('Akses Dilarang');
	window.location.href='../index.php';
	</script>";
} elseif ($_SESSION["hakakses"] != "guru") { ?>
    <script>
	history.go(-1);
	</script>
    <?php }
?>
<!DOCTYPE html>
<html>
<head>
	<meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Halaman Guru Mapel</title>
    <script src="../lib/jquery-min-google.js"></script>
	<script src="js/js/select2.full.min.js"></script>
   
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.1.0/css/bootstrap.min.css" integrity="sha384-9gVQ4dYFwwWSjIDZnLEWnxCjeSWFphJiwGPXr1jddIhOegiu1FwO5qRGvFXOdJZ4" crossorigin="anonymous">    
	<link rel="stylesheet" type="text/css" href="js/bootstrap_prestasi.css">
	<script src="js/jquery.min.js" type="text/javascript"></script>
    <script type="text/javascript" src="js/jquery_prestasi.js"></script>
	<script type="text/javascript" src="js/bootstrap_prestasi.js"></script>	
	<script type="text/javascript" src="js/script_prestasi.js"></script>
    <link href="../images/fav.ico" rel="shortcut icon">
    <script defer src="https://use.fontawesome.com/releases/v5.0.13/js/solid.js" integrity="sha384-tzzSw1/Vo+0N5UhStP3bvwWPq+uvzCMfrN1fEFe+xBmv1C/AtVX5K0uZtmcHitFZ" crossorigin="anonymous"></script>
    <script defer src="https://use.fontawesome.com/releases/v5.0.13/js/fontawesome.js" integrity="sha384-6OIrr52G08NpOFSZdxxz1xdNSndlD4vdcf/q2myIUVO0VsqaGHJsB0RaBE01VTOY" crossorigin="anonymous"></script>
<script src="js/js/select2.js"></script>
</head>
<body>
    <div class="wrapper">
        <!-- Sidebar  -->
        <nav id="sidebar">
            <div class="sidebar-header">
                <img src="../images/fav.ico">
                <h4>SISKA SMAK Immanuel</h4>
                <strong>SISKA</strong>
            </div>

            <ul class="list-unstyled components">
                <li>
                    <a href="index.php">
                    <i class="fas fa-table"></i>
					Presensi Mata Pelajaran
                    </a>
     			   	<!--<ul class="collapse list-unstyled" id="homeSubmenu">
                        <li>
                            <a href="#">Home 1</a>
                        </li>
                        <li>
                            <a href="#">Home 2</a>
                        </li>
                        <li>
                            <a href="#">Home 3</a>
                        </li>
                    </ul>-->      
                </li>
                <li>
                    <a href="perilaku.php">
                        <i class="fas fa-clipboard"></i>
                        Perilaku Sosial<br>
                        Peserta Didik
                    </a>
     			   	<!--<ul class="collapse list-unstyled" id="homeSubmenu">
                        <li>
                            <a href="#">Home 1</a>
                        </li>
                        <li>
                            <a href="#">Home 2</a>
                        </li>
                        <li>
                            <a href="#">Home 3</a>
                        </li>
                    </ul>-->      
                </li>
                <li  class="active">
                    <a href="prestasi.php">
                        <i class="fas fa-trophy"></i>
                        Isi Prestasi
                    </a>
                    
                    <!--<a href="#pageSubmenu" data-toggle="collapse" aria-expanded="false" class="dropdown-toggle">
                        <i class="fas fa-copy"></i>
                        Pages
                    </a>
                    <ul class="collapse list-unstyled" id="pageSubmenu">
                        <li>
                            <a href="#">Page 1</a>
                        </li>
                        <li>
                            <a href="#">Page 2</a>
                        </li>
                        <li>
                            <a href="#">Page 3</a>
                        </li>
                    </ul>
                </li>
                <li>
                    <a href="#">
                        <i class="fas fa-image"></i>
                        Portfolio
                    </a>
                </li>
                <li>
                    <a href="#">
                        <i class="fas fa-question"></i>
                        FAQ
                    </a>
                </li>-->
                <li>
                    <a href="ekskul.php">
                        <i class="fas fa-futbol"></i>
                        Isi Ekskul
                    </a>
                </li>                
                <?php
$guru = $_SESSION["username"];
$sql = mysqli_query($conn, "SELECT jeniskelamin,nama FROM tb_guru WHERE lower='$guru'");
$gelar = mysqli_fetch_array($sql);
if ($gelar["jeniskelamin"] == "L")
{
    $panggilan = "Bapak ";
}
else
{
    $panggilan = "Ibu ";
}
?>

                <li>
                    <a href="../logout.php">
                        <i class="fas fa-unlock"></i>
                        Logout<br>
                        &nbsp;&nbsp;&nbsp;&nbsp;<?php echo $gelar["nama"]; ?>
                    </a>
                </li>
            </ul>

<ul class="list-unstyled CTAs">
                                            <li>
                    <a href="http://cbtsma.ski.sch.id:5739" class="download" target="_new">			<i class="fas fa-book"></i>&nbsp;&nbsp;E-Rapor SMAKIMM</a>
                </li>
                <li>
                    <a href="https://ski.sch.id/new/sma-kristen-immanuel/" class="article" target="_new"><i class="fas fa-globe"></i>&nbsp;&nbsp;Website SKI</a>
                </li>
                <li>
                    
                    <a href="http://sekolah.data.kemdikbud.go.id/index.php/chome/profil/FB73AF69-B8FD-4FF6-9BBC-B5E8D56B040A" class="article" target="_new">			<i class="fas fa-school"></i>&nbsp;&nbsp;SEKOLAH KITA</a>
                </li>

            </ul>
        </nav>

        <!-- Page Content  -->
        <div id="content">

            <nav class="navbar navbar-expand-lg navbar-light bg-light">
                <div class="container-fluid">

                    <button type="button" id="sidebarCollapse" class="btn btn-info">
                        <i class="fas fa-align-justify"></i>
                        <span></span>
                    </button>
                    <font size="+2">PRESTASI</font>
                </div>
            </nav>
		<p align="justify">Silahkan di isi prestasi yang dicapai oleh peserta didik.</p>       

				<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#modal-tambah">Tambah</button>
                    <div class="line"></div>

				<div id="data-prestasi">
				</div>
		</div>
	</div>
</div>	
	<div id="modal-tambah" class="modal fade" role="dialog">
		<div class="modal-dialog modal-lg">
			<div class="modal-content">
				<form role="form" id="form-tambah" method="post" action="input_prestasi.php" enctype="multipart/form-data">
				<div class="modal-header">
                	<h4 class="modal-title">Tambah Prestasi</h4>
					<button type="button" class="close" data-dismiss="modal">&times;</button>
				</div>
					<div class="modal-body">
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
							<input class="form-control" id="tapel" name="tapel" value="<?php echo $tapel_global; ?>" hidden>
                            <label><?php echo $semester .
                                " " .
                                $tapel_global; ?></label>
							<input class="form-control" id="kodeprestasi" name="kodeprestasi" value="<?php
       $urut = 1;
       $cek = mysqli_num_rows(
           mysqli_query($connect, "SELECT * FROM tb_prestasi")
       );
       $angka = $urut + $cek;
       echo "PRESTASI" . $angka;
       ?>" hidden>												
                        </div>	                        	
						<div class="form-group">
							<label>Nama Perlombaan</label>
							<input class="form-control" id="nama" name="nama" placeholder="Masukkan Nama Perlombaan" required>
						</div>
						<div class="form-group">
							<label>Jenis Perlombaan</label>
                            <select name="jenis" id="jenis" class="form-control" required>
                            <option value="akademik">Akademik</option>
                            <option value="non-akademik">Non - Akademik</option>
                            </select>
						</div>                        
						<div class="form-group">
							<label>Tingkat Perlombaan</label>
                            <select name="tingkat" id="tingkat" class="form-control" required>
                            <option value="Kota / Kabupaten">Kota / Kabupaten</option>
                            <option value="Provinsi">Provinsi</option>
                            <option value="Nasional">Nasional</option>
                            <option value="Internasional">Internasional</option>                            
                            </select>
						</div>
						<div class="form-group">
							<label>Hasil Perlombaan</label>
                            <select name="juara" id="juara" class="form-control" required>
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
							<option value="The Best Makeup">The Best Makeup</option>		<option value="Most Viral">Most Viral</option>								
							
                            </select>
						</div>
                       
                                                                             
						<div class="form-group">
                        <?php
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
                        ?>
							<label>Guru Pembina</label><br>					
                            <input type="text" id="guru" name="guru" class="form-control" value="<?php echo $daftarguru[
                                "kodeguru"
                            ]; ?>" hidden="hidden">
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
							<select name="pesertadidik[]" multiple="multiple" id="pesertadidik" style="width:100%" required>
                            	<?php
                             $sql_grup = mysqli_query(
                                 $conn,
                                 "SELECT DISTINCT tb_siswa_detail.kodekelas FROM tb_siswa_detail WHERE tahunpelajaran = '$tapel_global' ORDER BY kodekelas ASC"
                             );
                             while ($grup = mysqli_fetch_array($sql_grup)) {
                                 $grupkelas = $grup["kodekelas"]; ?>
                                <optgroup disabled label="<?php echo "--- " .
                                    $grupkelas .
                                    " ---"; ?>"></optgroup>
                                <?php
                                $sql_grup_siswa = mysqli_query(
                                    $conn,
                                    "SELECT tb_siswa_detail.kodekelas,tb_siswa.nis,tb_siswa.nama FROM tb_siswa JOIN tb_siswa_detail WHERE tb_siswa.nis = tb_siswa_detail.nis AND tb_siswa_detail.kodekelas = '$grupkelas' AND tb_siswa_detail.tahunpelajaran='$tapel_global'"
                                );
                                while (
                                    $grup_siswa = mysqli_fetch_array(
                                        $sql_grup_siswa
                                    )
                                ) { ?>
                                <option value="<?php echo $grup_siswa[
                                    "nis"
                                ]; ?>"><?php echo $grup_siswa["nama"] .
    " (" .
    $grup_siswa["kodekelas"] .
    ")"; ?></option>
                                <?php }

                             }
                             ?>
                            </select>
						</div>                         
						<div class="form-group">
                        <label>Dokumentasi</label>
						<div class="input-container">     
  						<input type="file" name="dokumentasi" id="dokumentasi" required>
    					<button type="button" class="browse-btn">
      					Browse . . .
    					</button>
  						<span class="file-info">Upload Foto</span>
						</div>
                        <label style="font-size:14px"><i>Foto Maks. 2MB (Ekstensi .png atau .jpg)</i></label>
						</div>							
										
					</div>
					
					<div class="modal-footer">
						<button type="button" class="btn btn-info" data-dismiss="modal">Batal</button>
						<button type="submit" class="btn btn-primary" name="submit">Simpan</button>
					</div>
				</form>		
			</div>
		</div>
	</div>
	
	
	<div id="modal-edit" class="modal fade" role="dialog">
		<div class="modal-dialog modal-lg">
			<div class="modal-content">
				<form role="form" id="form-edit" method="post" action="update_prestasi.php" enctype="multipart/form-data">
				<div class="modal-header">
					<h4 class="modal-title">Edit Prestasi</h4>
					<button type="button" class="close" data-dismiss="modal">&times;</button>                    
				</div>
                
					<div class="modal-body">
						<div id="data-edit">
						
						</div>				
					</div>
					
					<div class="modal-footer">
						<button type="button" class="btn btn-info" data-dismiss="modal">Batal</button>
						<button type="submit" class="btn btn-primary" name="submit">Simpan</button>
					</div>
				</form>		
			</div>
		</div>
	</div>
    
	<div id="modal-view" class="modal fade" role="dialog">
		<div class="modal-dialog2 modal-lg2">
			<div class="modal-content">
				<div class="modal-header">
					<h4 class="modal-title">Preview Gambar</h4>
					<button type="button" class="close" data-dismiss="modal">&times;</button>                    
				</div>
                
					<div class="modal-body">
						<div id="data-view">
						
						</div>				
					</div>			
			</div>
		</div>
	</div>
    
</div>     
</div>

<script type="text/javascript">

    $('#pesertadidik').select2({
        dropdownParent: $('#modal-tambah')
    });
var $exampleMulti = $("#pesertadidik").select2();
$("#hapus").on("click", function () {
    $exampleMulti.val(null).trigger("change");
});
</script>

<script>
const uploadButton = document.querySelector('.browse-btn');
const fileInfo = document.querySelector('.file-info');
const realInput = document.getElementById('dokumentasi');
uploadButton.addEventListener('click', () => {
  realInput.click();
});

realInput.addEventListener('change', () => {
  const name = realInput.value.split(/\\|\//).pop();
  const truncated = name.length > 20 
    ? name.substr(name.length - 20) 
    : name;
  
  fileInfo.innerHTML = truncated;
});
</script>
    <!-- Popper.JS -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.14.0/umd/popper.min.js" integrity="sha384-cs/chFZiN24E4KMATLdqdvsezGxaGsi4hLGOzlXwp5UZB1LY//20VyM2taTB4QvJ" crossorigin="anonymous"></script>
    <!-- Bootstrap JS -->
    <script type="text/javascript">
        $(document).ready(function () {
            $('#sidebarCollapse').on('click', function () {
                $('#sidebar').toggleClass('active');
            });
        });
    </script>
</body>
</html>     