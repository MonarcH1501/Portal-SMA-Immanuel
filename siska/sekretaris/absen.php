<?php include "../conn.php";
if (isset($_SESSION["status"]) != "login") {
    echo "<script type='text/javascript'>alert('Akses Dilarang');
	window.location.href='../index.php';
	</script>";
} elseif ($_SESSION["hakakses"] != "sekretaris") { ?>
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

    <title>Absensi Harian</title>

    <!-- Bootstrap CSS CDN -->
    <link rel="stylesheet" href="../lib/bootstrap.css">
    <link href="../images/fav.ico" rel="shortcut icon">
    <!-- Our Custom CSS -->
    <link rel="stylesheet" href="../style.css">
    <!-- Font Awesome JS -->
    <script defer src="../lib/font-awesome-solid.js" crossorigin="anonymous"></script>
    <script defer src="../lib/font-awesome.js" crossorigin="anonymous"></script>
    <script src="../lib/jquery-1.12.4.js"></script>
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
                        <i class="fas fa-home"></i> Beranda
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
                <li class="active">
                    <a href="absen.php">
                        <i class="fas fa-sticky-note"></i> Isi Absensi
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
                        <a href="../logout.php">
                            <i class="fas fa-unlock"></i> Logout
                        </a>
                    </li>
            </ul>

            <ul class="list-unstyled CTAs">
                <li>
                    <a href="https://ski.sch.id/new/sma-kristen-immanuel/" class="download" target="_new"><i class="fas fa-globe"></i>&nbsp;&nbsp;Website SKI</a>
                </li>
                <li>

                    <a href="http://sekolah.data.kemdikbud.go.id/index.php/chome/profil/FB73AF69-B8FD-4FF6-9BBC-B5E8D56B040A" class="article" target="_new"> <i class="fas fa-school"></i>&nbsp;&nbsp;SEKOLAH KITA</a>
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
                    <font size="+2"><div align="right">ABSENSI HARIAN<br>
                    <?php
                    require_once "../tanggal.php";
                    echo hari_ini() . ", " . tgl_indo(date("Y-m-d"));
                    ?>
                    </div>
                    </font>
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
            <div align="justify">
                <u>Silahkan lakukan pengisian absensi.</u>
                <table>
                    <tr>
                        <td width="2%">1.</td>
                        <td>Absen wajib diisi setiap hari selama Kegiatan Belajar Mengajar. Jika peserta didik hadir semua, silahkan centang "Peserta Didik Hadir Semua".</td>
                    </tr>
                    <tr>
                        <td width="2%">2.</td>
                        <td>Pastikan nama guru mapel dipilih terlebih dahulu.</td>
                    </tr>
                    <tr>
                        <td width="2%">3.</td>
                        <td>Untuk melihat hasil isian absen, silahkan klik Beranda dan lakukan pencarian data absensi perserta didik sesuai dengan hari yang diinginkan.</td>
                    </tr>
                    <td>&nbsp;</td>
                </table>
                <div class="line"></div>
                <form action='simpan_absen.php' method='post'>
                    <table width="100%">
                        <tr>
                            <td colspan="3">Tanggal</td>
                            <td>:
                                <input type="text" id="tanggal" name="tanggal[]" class="tanggal" value="<?php echo date(
                                    " Y-m-d G:i:s "
                                ) . date("Y-m-d "); ?>" hidden>
                                <?php echo hari_ini() .
                                    ", " .
                                    tgl_indo(date("Y-m-d")); ?>
                            </td>
                        </tr>
                        <tr>
                            <td colspan="3">Nama Guru Mapel</td>
                            <?php $data_guru = mysqli_query(
                                $mysqli,
                                "SELECT tb_mapel.kodemapel,tb_guru.kodeguru, tb_guru.nama,tb_mapel.namamapel FROM tb_mapel JOIN tb_guru ON tb_mapel.kodeguru = tb_guru.kodeguru where kodekelas='$_SESSION[kodekelas]' AND tb_mapel.tahunpelajaran='$tapel_global' ORDER BY `tb_guru`.`nama` ASC;"
                            ); ?>
                            <td> :
                                <select name='guru[]' id="guru" class='dropdown-guru' required onchange="enableButton()">
                                    <option value='' name="tidak_pilih" selected>-- Pilih Nama Guru --</option>
                                    <?php while (
                                        $daftarguru = mysqli_fetch_array(
                                            $data_guru
                                        )
                                    ) { ?>
                                    <option value="<?php echo $daftarguru[
                                        "kodeguru"
                                    ]; ?>" name="guru">
                                        <?php echo $daftarguru["nama"]." (".$daftarguru["namamapel"].")"; ?>
                                    </option>
                                    <?php } ?>
                                </select>
                            </td>
						</tr>
						<tr>
                            <td width="5%">
                                <label class="nis-style">
                                    <input type="checkbox" name="hadir[]" id="hadir" value="1" /><span class="checkmark"></label></td>
        <td colspan="2" width="25%" align="justify">PESERTA DIDIK HADIR SEMUA</td>
        <td align="right">&nbsp;</td>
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
        $data_siswa = mysqli_query(
            $mysqli,
            "SELECT tb_siswa.nis, tb_siswa.nama, tb_siswa_detail.kodekelas
			FROM tb_siswa
			INNER JOIN tb_siswa_detail
			ON tb_siswa.nis=tb_siswa_detail.nis
			WHERE tb_siswa_detail.kodekelas='$_SESSION[kodekelas]' AND tb_siswa_detail.tahunpelajaran='$tapel_global';"
        );
        $jumlah = mysqli_num_rows($data_siswa);
        $no = 1;
        while ($baris = mysqli_fetch_array($data_siswa)) { ?>
<script src="looping.js"></script>
            <tr>
            <td align="center"><?php echo $no . "."; ?>
            </td>
            <td align="center"><label class="nis-style"><input type="checkbox" name="nis[]" id="nis<?php echo $no; ?>" class="check-nis"value="<?php echo $baris[
    "nis"
]; ?>"/><span class="checkmark"></label>
            </td>
            <td align="center"><?php echo $baris["nis"]; ?></td>
            <td><?php echo "&nbsp;" . $baris["nama"]; ?></td>
            <td align="center"><?php echo $baris["kodekelas"]; ?></td>
            <td>
              <select name='dropdown[]' id="dropdown<?php echo $no; ?>" class='dropdown-absen' value="" disabled="true">
                <option value="B" name="belum_ada_keterangan" selected>Belum Ada Keterangan</option>
              	<option value="S" name="sakit">Sakit</option>
              	<option value="I" name="izin">Izin</option>
				<option value="A" name="alpa">Alpa</option>              
              </select>
            </td>
            <td>
            <input type="text" id="keterangan<?php echo $no; ?>" name="keterangan[]" class="keterangan" disabled="true" placeholder="Keterangan Max. 100 Karakter" maxlength="100" required oninvalid="this.setCustomValidity('Masukkan Keterangan')" oninput="setCustomValidity('')">
            </td>
            <?php $no++;}
        echo "</tr>";
        echo "</table>";
        ?>
        <p align="right"><input type="submit" class="loginbtn" value="Simpan" id="submit-button" disabled /></p>
        </form>
        <div class="line"></div>
</div>
    </div>
    <!-- jQuery CDN - Slim version (=without AJAX) -->
    <script src="../lib/jquery-cdn.js"></script>
    <!-- Popper.JS -->
    <script src="../lib/popper.js"></script>
    <!-- Bootstrap JS -->
    <script src="../lib/bootstrap.js"></script>

    <script type="text/javascript">	
	function enableButton()
{
    var selectelem = document.getElementById('guru');
    var btnelem = document.getElementById('submit-button');
    btnelem.disabled = !selectelem.value;
}

        $(document).ready(function () {
            $('#sidebarCollapse').on('click', function () {
                $('#sidebar').toggleClass('active');
            });
        });
    </script>
</body>

</html>