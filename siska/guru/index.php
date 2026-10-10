<?php
require "../conn.php";
require "../tanggal.php";
if (isset($_SESSION["status"]) != "login")
{
    echo "<script type='text/javascript'>alert('Akses Dilarang');
	window.location.href='../index.php';
	</script>";
}
?>

<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
	<!-- Load librari/plugin jquery nya -->
<script src="js/jquery.min.js" type="text/javascript"></script>
	
<!-- Load File javascript config.js -->
<script src="js/config.js" type="text/javascript"></script>
    <title>Halaman Guru Mapel</title>
	
    <!-- Bootstrap CSS CDN -->
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.1.0/css/bootstrap.min.css" integrity="sha384-9gVQ4dYFwwWSjIDZnLEWnxCjeSWFphJiwGPXr1jddIhOegiu1FwO5qRGvFXOdJZ4" crossorigin="anonymous">
    <link href="../images/fav.ico" rel="shortcut icon">
    <!-- Our Custom CSS -->
    <link rel="stylesheet" href="../style.css">
    <!-- Font Awesome JS -->
    <script defer src="https://use.fontawesome.com/releases/v5.0.13/js/solid.js" integrity="sha384-tzzSw1/Vo+0N5UhStP3bvwWPq+uvzCMfrN1fEFe+xBmv1C/AtVX5K0uZtmcHitFZ" crossorigin="anonymous"></script>
    <script defer src="https://use.fontawesome.com/releases/v5.0.13/js/fontawesome.js" integrity="sha384-6OIrr52G08NpOFSZdxxz1xdNSndlD4vdcf/q2myIUVO0VsqaGHJsB0RaBE01VTOY" crossorigin="anonymous"></script>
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
                <li class="active">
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
                <li>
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
                    <font size="+2">PRESENSI</font>
                    <!--<button class="btn btn-dark d-inline-block d-lg-none ml-auto" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <i class="fas fa-align-justify"></i>
                    </button>

                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul class="nav navbar-nav ml-auto">
                            <li class="nav-item active">
                                <a class="nav-link" href="#">Page</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Page</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Page</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" href="#">Page</a>
                            </li>
                        </ul>
                    </div>-->
                </div>
            </nav>
    <script src="../datepicker/jquery.js"></script>
    <script src="../datepicker/js/gijgo.js" type="text/javascript"></script>
    <link href="../datepicker/css/gijgo.css" rel="stylesheet" type="text/css" />

		<p align="justify">Silahkan di isi sesuai dengan kehadiran peserta didik.</p>            

<form method="post">
<table width="60%">
<tr>
<td width="40%">
<select name="mapel" id="mapel" class="dropdown-mapel">
<option value="0">-- Pilih Mata Pelajaran --</option>
<?php
$kodeguru = mysqli_query($connect, "SELECT tb_guru.kodeguru FROM tb_user INNER JOIN tb_guru ON tb_user.username = tb_guru.lower WHERE tb_user.username = '$_SESSION[username]'");
$datakodeguru = mysqli_fetch_array($kodeguru);
$sql = mysqli_query($connect, "SELECT kodemapel,namamapel,kodekelas FROM tb_mapel where kodeguru = '$datakodeguru[kodeguru]' AND tahunpelajaran='$tapel_global'");
while ($data = mysqli_fetch_array($sql))
{
    echo "<option value='" . $data["kodemapel"] . "'>" . $data["namamapel"] . " " . $data["kodekelas"] . "</option>";
}
?>
</select>
</td>
<td width="40%">
<select name="kelas" id="kelas" class="dropdown-mapel" required onChange="this.form.submit();">
<option value="0">-- Pilih Kelas --</option>
</select>
</td>
<td width="20%">
<div id="loading" style="margin-top: 15px;">
<img src="images/loading.gif" width="18"><small>Loading...</small>
</div>
</td>
</tr>
</table>
		<div class="line"></div>
<br>
</form>
<?php if (isset($_POST["kelas"]))
{ ?>
<form method="post" action="simpan_presensi.php">
<script>
function sync()
{
  var n1 = document.getElementById('datepicker');
  var n2 = document.getElementById('tanggal');
  var n3 = document.getElementById('tanggalTampil');
  const d = new Date(n1.value);
  const months = ["","Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const days = ["Minggu","Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  n3.innerHTML = ": "+days[d.getDay(n1.value)]+", "+d.getDate(n1.value)+" "+(months[d.getMonth(n1.value)+1])+" "+d.getFullYear(n1.value);
  n2.value = n1.value;
}
</script>
                    <table width="100%">
                        <tr>
                            <td>Tanggal</td>
                            <td><div id="tanggalTampil">
							<?php
                                $tanggal = date("Y-m-d");
                                echo ": " .
                                    hari_ini() .
                                    ", " .
                                    tgl_indo($tanggal);
                                ?>
</div></td><td>Tanggal Lewat?
	<script type="text/javascript">
    function ShowHideDiv() {
        var konfirmasi = document.getElementById("konfirmasi");
        var lupaisi = document.getElementById("lupaisi");
        lupaisi.style.display = konfirmasi.value == "1" ? "block" : "none";
    }
</script>
            <select id="konfirmasi" onchange = "ShowHideDiv()">
            <option value="0">Tidak</option>
            <option value="1">Ya</option>
            </select>
            <div id="lupaisi" style="display: none">
            <input id="datepicker" name="datepicker" readonly placeholder="Khusus Lupa" onChange="sync()"/>
			<input id="tanggal" name="tanggal" value="<?php echo date("Y-m-d");?>" hidden>
                            </div></td>
                        </tr>
                        <tr>
                            <td>Nama Guru Mapel</td>
                            <?php
    $data_guru = mysqli_query($mysqli, "SELECT tb_guru.kodeguru, tb_guru.nama
			FROM tb_guru where kodeguru='$datakodeguru[kodeguru]';");
    $daftarguru = mysqli_fetch_array($data_guru);
?>
                            <td> :
                                <input type="text" id="guru" name="guru[]" class="guru" value="<?php echo $daftarguru["kodeguru"]; ?>" hidden>
                                <?php echo $daftarguru["nama"]; ?>
                            </td>
                        </tr>
<tr>
                            <td>Mata Pelajaran</td>
                            <td colspan="4">:
                                <input type="text" id="mapelfinal" name="mapelfinal[]" class="mapelfinal" value="<?php echo $_POST["mapel"]; ?>" hidden>
                                <?php
    $namamapel = mysqli_query($connect, "SELECT namamapel FROM tb_mapel where kodemapel = '$_POST[mapel]'");
    $tampilmapel = mysqli_fetch_array($namamapel);
    echo $tampilmapel["namamapel"];
?>
                            </td>
                        </tr>
<tr>
                            <td>Kelas</td>
                            <td colspan="4">:
                                <input type="text" id="kelasfinal" name="kelasfinal[]" class="kelasfinal" value="<?php echo $_POST["kelas"]; ?>" hidden>
                                <?php echo $_POST["kelas"]; ?>
                            </td>
                        </tr>
                        <tr>
                        <td rowspan="3">
                          Jam Pelajaran</td>
<td>
<label class="nis-style"><input type="checkbox" name="jammapel[]" id="jammapel" value="1" onChange="document.getElementById('kirim').disabled = !this.checked;"/><span class="checkmark"></span>&nbsp;Jam ke-1&nbsp;</label>
</td>
<td width="21%">
<label class="nis-style"><input type="checkbox" name="jammapel[]" id="jammapel" value="2" onChange="document.getElementById('kirim').disabled = !this.checked;"/><span class="checkmark"></span>&nbsp;Jam ke-2&nbsp;</label>
</td>
<td width="21%">
<label class="nis-style"><input type="checkbox" name="jammapel[]" id="jammapel" value="3" onChange="document.getElementById('kirim').disabled = !this.checked;"/><span class="checkmark"></span>&nbsp;Jam ke-3&nbsp;</label>
</td>
<td width="21%">
<label class="nis-style"><input type="checkbox" name="jammapel[]" id="jammapel" value="4" onChange="document.getElementById('kirim').disabled = !this.checked;"/><span class="checkmark"></span>&nbsp;Jam ke-4&nbsp;</label>
</td>
</tr>
<tr>
<td width="21%">
<label class="nis-style"><input type="checkbox" name="jammapel[]" id="jammapel" value="5" onChange="document.getElementById('kirim').disabled = !this.checked;"/><span class="checkmark"></span>&nbsp;Jam ke-5&nbsp;</label></td>
<td>
<label class="nis-style"><input type="checkbox" name="jammapel[]" id="jammapel" value="6" onChange="document.getElementById('kirim').disabled = !this.checked;"/><span class="checkmark"></span>&nbsp;Jam ke-6&nbsp;</label></td>
<td>
<label class="nis-style"><input type="checkbox" name="jammapel[]" id="jammapel" value="7" onChange="document.getElementById('kirim').disabled = !this.checked;"/><span class="checkmark"></span>&nbsp;Jam ke-7&nbsp;</label></td>
<td>
<label class="nis-style"><input type="checkbox" name="jammapel[]" id="jammapel" value="8" onChange="document.getElementById('kirim').disabled = !this.checked;"/><span class="checkmark"></span>&nbsp;Jam ke-8&nbsp;</label></td>
</tr>
<tr>
<td>
<label class="nis-style"><input type="checkbox" name="jammapel[]" id="jammapel" value="9" onChange="document.getElementById('kirim').disabled = !this.checked;"/><span class="checkmark"></span>&nbsp;Jam ke-9&nbsp;</label></td>
<td width="21%">
<label class="nis-style"><input type="checkbox" name="jammapel[]" id="jammapel" value="A" onChange="document.getElementById('kirim').disabled = !this.checked;"/><span class="checkmark"></span>&nbsp;Jam ke-10&nbsp;</label>				
</td>
                        </tr>                    
                        <tr>
                            <td colspan="2">
<label class="nis-style">
<input type="checkbox" name="hadir[]" id="hadir" value="1" /><span class="checkmark"></span>&nbsp;PESERTA DIDIK HADIR SEMUA</label>
</td>
<td><input type='submit' name='btlNihil' class="batalbtn" value="Batal Nihil" id="btlNihil"/></td>
        </tr>
        <tr>
        <td>&nbsp;</td>
        </tr>        
        </table>
        <table border="2" width="100%" class="tampil-data">
        <tr align="center">
        <th width="2%">NO</th>
        <th width="2%"><center>Absen</center></th>
 		<th width="9%"><center>NIS</center></th>
 		<th><center>Nama</center></th>
 		<th width="5%"><center>Kelas</center></th>
 		<th width="15%"><center>Alasan</center></th>
        <th width="25%"><center>Keterangan</center></th>
 		</tr>
        <?php
    $data_siswa = mysqli_query($mysqli, "SELECT tb_siswa.nis, tb_siswa.nama, tb_siswa_detail.kodekelas
			FROM tb_siswa
			INNER JOIN tb_siswa_detail
			ON tb_siswa.nis=tb_siswa_detail.nis
			WHERE tb_siswa_detail.kodekelas='$_POST[kelas]' AND tb_siswa_detail.tahunpelajaran='$tapel_global'");
    $jumlah = mysqli_num_rows($data_siswa);
    $no = 1;
    while ($baris = mysqli_fetch_array($data_siswa))
    { ?>
<script src="../sekretaris/looping.js"></script>
            <tr>
            <td align="center"><?php echo $no . "."; ?>
            </td>
            <td align="center"><label class="nis-style"><input type="checkbox" name="nis[]" id="nis<?php echo $no; ?>" class="check-nis"value="<?php echo $baris["nis"]; ?>"/><span class="checkmark"></label>
            </td>
            <td align="center"><?php echo $baris["nis"]; ?></td>
            <td><?php echo "&nbsp;" . $baris["nama"]; ?></td>
            <td align="center"><?php echo $baris["kodekelas"]; ?></td>
            <td>
              <select name='dropdown[]' id="dropdown<?php echo $no; ?>" class='dropdown-absen' value="" disabled="true">
              	<option value="S" name="sakit" selected>Sakit</option>
              	<option value="I" name="izin">Izin</option>
                <option value="A" name="izin">Alpa</option>
                <option value="B" name="izin">Belum Ada Keterangan</option>              
              </select>
            </td>
            <td>
            <input type="text" id="keterangan<?php echo $no; ?>" name="keterangan[]" class="keterangan" disabled="true" placeholder="Keterangan Max. 100 Karakter" maxlength="100" required oninvalid="this.setCustomValidity('Masukkan Keterangan')" oninput="setCustomValidity('')">
            </td>
            <?php $no++;
    }
    echo "</tr>";
    echo "</table>";
?>
        <p align="right"><input type='submit' name='kirim' class="loginbtn" value="Simpan" id="kirim" disabled/></p>

</form>
<form action="remove.php" method="post">
<p align="right"><input type='submit' name='batalNihil' class="batalbtn" value="Batal Nihil" id="batalNihil" hidden/></p>
<input type="text" id="batalMapel" name="batalMapel[]" class="batalMapel" value="<?php echo $_POST["mapel"]; ?>" hidden>
<input type="text" id="batalTanggal" name="batalTanggal[]" class="batalTanggal" value="<?php echo $tanggal; ?>" hidden>
<input type="text" id="batalKelas" name="batalKelas[]" class="batalKelas" value="<?php echo $_POST["kelas"]; ?>" hidden>
</form>
<?php
} ?>
</div>
    <!-- Popper.JS -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.14.0/umd/popper.min.js" integrity="sha384-cs/chFZiN24E4KMATLdqdvsezGxaGsi4hLGOzlXwp5UZB1LY//20VyM2taTB4QvJ" crossorigin="anonymous"></script>
    <!-- Bootstrap JS -->
    <script src="https://stackpath.bootstrapcdn.com/bootstrap/4.1.0/js/bootstrap.min.js" integrity="sha384-uefMccjFJAIv6A+rW+L4AHf99KvxDjWSu1z9VI8SKNVmz4sk7buKt/6v9KI65qnm" crossorigin="anonymous"></script>
<script>
        $(document).ready(function () {
            $('#sidebarCollapse').on('click', function () {
                $('#sidebar').toggleClass('active');
            });
        });
    </script>
	<script type="text/javascript">
	if(document.getElementById("jammapel").checked) {
    document.getElementById('jammapelHidden').disabled = true;
	}
	</script>
    <script>
	$("#btlNihil").click(function(){
    $("#batalNihil").click(); 
    return false;
});
	</script>
    	<script>
        $('#datepicker').datepicker({
            uiLibrary: 'bootstrap4',modal: true,format: "yyyy-mm-dd"
        }
		);
    </script>

</body>
</html>
