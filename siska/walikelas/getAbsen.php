<?php
include "../conn.php";
$bulan       = $_POST['bulan'];
$kelas       = $_SESSION['kodekelas'];
$tapel       = $tapel_global;
$tapel_awal  = substr($tapel, 0, 4); //2018
$tapel_akhir = substr($tapel, -4); //2019
$noday       = cal_days_in_month(CAL_GREGORIAN, $bulan, $tapel_akhir);
$hari        = intval($noday);
$html        = "<script src='https://ajax.googleapis.com/ajax/libs/jquery/2.1.1/jquery.min.js'></script>";
$html .= "<table border='2' width='100%' class='tampil-data'>
<tr align='center'>
<th rowspan='2' width='2%'>No</th>
<th rowspan='2' width='7%'>NIS</th>
<th rowspan='2' width='20%'>Nama</th>
<th colspan='$hari' width='65%'>Tanggal</th>
<th rowspan='2' width='2%'>S</th>
<th rowspan='2' width='2%'>I</th>
<th rowspan='2' width='2%'>A</th>
<th rowspan='2' width='2%'>B</th>
</tr><tr>";
$n = 1;
while ($n < $noday + 1) {
    if ($n < 10) {
        $nx = "0" . $n;
    } else {
        $nx = $n;
    }
    $html .= "<td width='3%' align='center' style='background:#333;color:#FFF;border-color:#FFF;'><b>$nx</b></td>";
    $n++;
}
$data = mysqli_query($connect, "SELECT tb_siswa_detail.kodekelas,tb_siswa.nama,tb_siswa.nis FROM tb_siswa JOIN tb_siswa_detail WHERE tb_siswa_detail.nis = tb_siswa.nis AND tb_siswa_detail.kodekelas = '$kelas' AND tb_siswa_detail.tahunpelajaran = '$tapel_global' ORDER BY tb_siswa.nama ASC");
if ($data == false) {
    die(mysqli_errno());
}
$no = 1;
while ($hasil = mysqli_fetch_array($data)) {
    $nama = $hasil['nama'];
    $html .= "</tr><tr>
<td align=center style='  padding-top:5px;
  padding-bottom:5px;
  padding-right:10px; '>$no.</td>
<td style='  padding-top:5px;
  padding-bottom:5px;
  padding-right:10px; '>&nbsp;$hasil[nis]</td>
<td style='  padding-top:5px;
  padding-bottom:5px;
  padding-right:10px; '>$nama</td>";
    $n = 1;
    while ($n < $noday + 1) {
        if ($bulan > 6) {

		   //if ($numSpesial > 0){
		   //$html .= "<td class='combat' style='display:none;'>0</td>";
           //$html .= "<td class='combat' align='center'><strong>.</strong></td>";		
			//}
			$jumlahSesi = mysqli_query($connect, "SELECT COUNT(*) as total FROM tb_status_presensi WHERE Month(tb_status_presensi.tanggal)='$bulan' AND day(tb_status_presensi.tanggal)='$n' AND YEAR(tb_status_presensi.tanggal)='$tapel_awal' AND tb_status_presensi.kodekelas='$kelas'");
            $hasilJSesi = mysqli_fetch_array($jumlahSesi);
            $totalSesi  = intval($hasilJSesi['total']);
if ($totalSesi == 0) {
                $html .= "<td bgcolor=#FDB2B4>&nbsp;</td>";
            } else {
                // 2. QUERY JUMLAH S, I, A, dan B (BARU)
                
                // Hitung Sakit
                $jumlahSakit = mysqli_query($connect, "SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='$bulan' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_awal' AND nis='$hasil[nis]' AND absen='S'");
                $arrayJSakit = mysqli_fetch_array($jumlahSakit);
                $hasilJSakit = intval($arrayJSakit['total']);
                $totalSakit  = $hasilJSakit * 3; // Bobot Sakit

                // Hitung Izin
                $jumlahIzin = mysqli_query($connect, "SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='$bulan' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_awal' AND nis='$hasil[nis]' AND absen='I'");
                $arrayJIzin = mysqli_fetch_array($jumlahIzin);
                $hasilJIzin = intval($arrayJIzin['total']);
                $totalIzin  = $hasilJIzin * 2; // Bobot Izin

                // Hitung Alpa
                $jumlahAlpa = mysqli_query($connect, "SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='$bulan' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_awal' AND nis='$hasil[nis]' AND absen='A'");
                $arrayJAlpa = mysqli_fetch_array($jumlahAlpa);
                $totalAlpa  = intval($arrayJAlpa['total']); // Bobot Alpa biasanya 1 (atau sesuaikan)

                // Hitung B (BARU)
                $jumlahB = mysqli_query($connect, "SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='$bulan' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_awal' AND nis='$hasil[nis]' AND absen='B'");
                $arrayJB = mysqli_fetch_array($jumlahB);
                $totalB  = intval($arrayJB['total']); // Sesuaikan jika B punya bobot perkalian

                // Total Kehadiran
                $totalSIA   = $hasilJSakit + $hasilJIzin + $totalAlpa + $totalB;
                $totalHadir = $totalSesi - $totalSIA;
                
                $tanggal    = $tapel_awal . '-' . $bulan . '-' . $n;
$cekSpesial = mysqli_query($connect, "SELECT * FROM `tb_absen` WHERE tanggal='$tanggal' AND nis='$hasil[nis]'");
                $numSpesial = mysqli_num_rows($cekSpesial);
                $arraySpesial = mysqli_fetch_array($cekSpesial);
                $absenSpesial = isset($arraySpesial['absen']) ? $arraySpesial['absen'] : '';

                // LOGIKA TAMPILAN WARNA (PRIORITAS 1: DATA REKAP ADA)
                if ($numSpesial > 0 && $absenSpesial == "S") {
                    $html .= "<td align='center' bgcolor='#199FD2' class='combat' style='display:none;'><b>1</b></td>";
                    $html .= "<td align='center' bgcolor='#199FD2'><b>S</b></td>";
                } else if ($numSpesial > 0 && $absenSpesial == "I") {
                    $html .= "<td align='center' bgcolor='#EADC0A' class='combat2' style='display:none;'><b>1</b></td>";
                    $html .= "<td align='center' bgcolor='#EADC0A'><b>I</b></td>";
                } else if ($numSpesial > 0 && $absenSpesial == "A") {
                    $html .= "<td align='center' bgcolor='#EB5860' class='combat3' style='display:none;'><b>1</b></td>";
                    $html .= "<td align='center' bgcolor='#EB5860'><b>A</b></td>";
                } else if ($numSpesial > 0 && $absenSpesial == "B") { // TAMBAHAN REKAP B
                    $html .= "<td align='center' bgcolor='#00cc00' class='combat4' style='display:none;'><b>1</b></td>";
                    $html .= "<td align='center' bgcolor='#00cc00'><b>B</b></td>";
                } 
                else if ($totalHadir > $totalSIA) {
                    // Jika Hadir
                    $html .= "<td class='combat' style='display:none;'>0</td>";
                    $html .= "<td class='combat' align='center'>.</td>";
                    // Hapus data absen jika siswa ternyata hadir (koreksi otomatis)
                    $absensiHadir = "DELETE FROM `tb_absen` WHERE tanggal='$tanggal' AND nis='$hasil[nis]'";
                    mysqli_query($connect, $absensiHadir);
                } else {
                    // LOGIKA TAMPILAN WARNA (PRIORITAS 2: KALKULASI HARIAN)
                    
                    // Kondisi SAKIT Dominan
                    if ($totalSakit > $totalIzin && $totalSakit > $totalAlpa && $totalSakit > $totalB) {
                        $html .= "<td align='center' bgcolor='#199FD2' class='combat' style='display:none;'><b>1</b></td>";
                        $html .= "<td align='center' bgcolor='#199FD2'><b>S</b></td>";
                        // ... (Logic Insert/Update S tetap sama) ...
                        $queryCek = mysqli_query($connect, "SELECT * FROM `tb_absen` WHERE tanggal='$tanggal' AND nis='$hasil[nis]'");
                        if (mysqli_num_rows($queryCek) == 0) {
                             mysqli_query($connect, "INSERT INTO `tb_absen` VALUES ('', '$tanggal', 'GURU25', '$hasil[nis]', 'S', 'Akumulasi >50%', '$tapel_global')");
                        } else {
                             mysqli_query($connect, "UPDATE `tb_absen` SET `absen` = 'S' WHERE `nis` = '$hasil[nis]' AND tanggal ='$tanggal'");
                        }

                    // Kondisi IZIN Dominan
                    } else if ($totalIzin > $totalSakit && $totalIzin > $totalAlpa && $totalIzin > $totalB) {
                        $html .= "<td align='center' bgcolor='#EADC0A' class='combat2' style='display:none;'><b>1</b></td>";
                        $html .= "<td align='center' bgcolor='#EADC0A'><b>I</b></td>";
                        // ... (Logic Insert/Update I) ...
                         $queryCek = mysqli_query($connect, "SELECT * FROM `tb_absen` WHERE tanggal='$tanggal' AND nis='$hasil[nis]'");
                        if (mysqli_num_rows($queryCek) == 0) {
                             mysqli_query($connect, "INSERT INTO `tb_absen` VALUES ('', '$tanggal', 'GURU25', '$hasil[nis]', 'I', 'Akumulasi >50%', '$tapel_global')");
                        } else {
                             mysqli_query($connect, "UPDATE `tb_absen` SET `absen` = 'I' WHERE `nis` = '$hasil[nis]' AND tanggal ='$tanggal'");
                        }

                    // Kondisi ALPA Dominan
                    } else if ($totalAlpa > $totalSakit && $totalAlpa > $totalIzin && $totalAlpa > $totalB) {
                        $html .= "<td align='center' bgcolor='#EB5860' class='combat3' style='display:none;'><b>1</b></td>";
                        $html .= "<td align='center' bgcolor='#EB5860'><b>A</b></td>";
                        // ... (Logic Insert/Update A) ...
                        $queryCek = mysqli_query($connect, "SELECT * FROM `tb_absen` WHERE tanggal='$tanggal' AND nis='$hasil[nis]'");
                        if (mysqli_num_rows($queryCek) == 0) {
                             mysqli_query($connect, "INSERT INTO `tb_absen` VALUES ('', '$tanggal', 'GURU25', '$hasil[nis]', 'A', 'Akumulasi >50%', '$tapel_global')");
                        } else {
                             mysqli_query($connect, "UPDATE `tb_absen` SET `absen` = 'A' WHERE `nis` = '$hasil[nis]' AND tanggal ='$tanggal'");
                        }

                    // Kondisi B Dominan (TAMBAHAN)
                    } else if ($totalB > $totalSakit && $totalB > $totalIzin && $totalB > $totalAlpa) {
                        $html .= "<td align='center' bgcolor='#00cc00' class='combat4' style='display:none;'><b>1</b></td>";
                        $html .= "<td align='center' bgcolor='#00cc00'><b>B</b></td>";
                        
                        // Logic Insert/Update B ke database tb_absen
                        $cekAbsensi = mysqli_query($connect, "SELECT * FROM `tb_absen` WHERE tanggal='$tanggal' AND nis='$hasil[nis]'");
                        if (mysqli_num_rows($cekAbsensi) == 0) {
                            $absensiTambah = "INSERT INTO `tb_absen` (`no`, `tanggal`, `kodeguru`, `nis`, `absen`, `keterangan`, `tahunpelajaran`) VALUES ('', '$tanggal', 'GURU25', '$hasil[nis]', 'B', 'Akumulasi >50%', '$tapel_global')";
                            mysqli_query($connect, $absensiTambah);
                        } else {
                            $updateAbsensi = mysqli_query($connect, "UPDATE `tb_absen` SET `absen` = 'B' WHERE `nis` = '$hasil[nis]' AND tanggal ='$tanggal'");
                        }
                    }
                }
            }
        } else {
            $jumlahSesi = mysqli_query($connect, "SELECT COUNT(*) as total FROM tb_status_presensi WHERE Month(tb_status_presensi.tanggal)='$bulan' AND day(tb_status_presensi.tanggal)='$n' AND YEAR(tb_status_presensi.tanggal)='$tapel_akhir' AND tb_status_presensi.kodekelas='$kelas'");
            $hasilJSesi = mysqli_fetch_array($jumlahSesi);
            $totalSesi  = intval($hasilJSesi['total']);
            if ($totalSesi == 0) {
                $html .= "<td bgcolor=#D7D7D7>&nbsp;</td>";
            } else {
                $jumlahSakit = mysqli_query($connect, "SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='$bulan' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_akhir' AND nis='$hasil[nis]' AND absen='S'");
                $arrayJSakit = mysqli_fetch_array($jumlahSakit);
                $hasilJSakit = intval($arrayJSakit['total']);
                $bobotSakit  = 3;
                $totalSakit  = intval($hasilJSakit) * $bobotSakit;
                
                $jumlahIzin = mysqli_query($connect, "SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='$bulan' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_akhir' AND nis='$hasil[nis]' AND absen='I'");
                $arrayJIzin = mysqli_fetch_array($jumlahIzin);
                $hasilJIzin = intval($arrayJIzin['total']);
                $bobotIzin  = 2;
                $totalIzin  = intval($hasilJIzin) * $bobotIzin;
                
                $jumlahAlpa = mysqli_query($connect, "SELECT COUNT(*) as total FROM tb_presensi WHERE Month(tb_presensi.tanggal)='$bulan' AND day(tb_presensi.tanggal)='$n' AND YEAR(tb_presensi.tanggal)='$tapel_akhir' AND nis='$hasil[nis]' AND absen='A'");
                $arrayJAlpa = mysqli_fetch_array($jumlahAlpa);
                $totalAlpa  = intval($arrayJAlpa['total']);
                
                $totalSIA   = $hasilJSakit + $hasilJIzin + $totalAlpa;
                $totalHadir = $totalSesi - $totalSIA;
                $tanggal    = $tapel_akhir . '-' . $bulan . '-' . $n;
			$cekSpesial = mysqli_query($mysqli, "SELECT * FROM `tb_absen` WHERE tanggal='$tanggal' AND nis='$hasil[nis]'");
		   	$numSpesial = mysqli_num_rows($cekSpesial);
			$arraySpesial = mysqli_fetch_array($cekSpesial);
			$absenSpesial = $arraySpesial['absen'];
			if ($numSpesial > 0 && $absenSpesial == "S"){
                        $html .= "<td align='center' bgcolor='#199FD2' class='combat' style='display:none;'><b>1</b></td>";
                        $html .= "<td align='center' bgcolor='#199FD2'><b>S</b></td>";				
				}else if ($numSpesial > 0 && $absenSpesial == "I"){
                        $html .= "<td align='center' bgcolor='#EADC0A' class='combat2' style='display:none;'><b>1</b></td>";
                        $html .= "<td align='center' bgcolor='#EADC0A'><b>I</b></td>";
				}else if ($numSpesial > 0 && $absenSpesial == "A"){
                        $html .= "<td align='center' bgcolor='#EB5860' class='combat3' style='display:none;'><b>1</b></td>";
                        $html .= "<td align='center' bgcolor='#EB5860'><b>A</b></td>";
				}	
				else                
                
                if ($totalHadir > $totalSIA) {
                    $html .= "<td class='combat' style='display:none;'>0</td>";
                    $html .= "<td class='combat' align='center'>.</td>";
                    $absensiHadir = "DELETE FROM `tb_absen` WHERE tanggal='$tanggal' AND nis='$hasil[nis]')";
                    mysqli_query($mysqli, $absensiHadir);
                    
                } else {
                    if ($totalSakit > $totalIzin && $totalSakit > $totalAlpa) {
                        $html .= "<td align='center' bgcolor='#199FD2' class='combat' style='display:none;'><b>1</b></td>";
                        $html .= "<td align='center' bgcolor='#199FD2'><b>S</b></td>";
                        $cekAbsensi = mysqli_query($mysqli, "SELECT * FROM `tb_absen` WHERE tanggal='$tanggal' AND nis='$hasil[nis]'");
                        $numAbsensi = mysqli_num_rows($cekAbsensi);
                        if ($numAbsensi == 0) {
                            $absensiTambah = "INSERT INTO `tb_absen` (`no`, `tanggal`, `kodeguru`, `nis`, `absen`, `keterangan`, `tahunpelajaran`) VALUES ('', '$tanggal', 'GURU25', '$hasil[nis]', 'S', 'Akumulasi >50%', '$tapel_global')";
                            mysqli_query($mysqli, $absensiTambah);
                        } else {
                            $updateAbsensi = mysqli_query($mysqli, "UPDATE `tb_absen` SET `absen` = 'S' WHERE `tb_absen`.`nis` = '$hasil[nis]' AND tanggal ='$tanggal'");
                        }
                        
                    } else if ($totalIzin > $totalSakit && $totalIzin > $totalAlpa) {
                        $html .= "<td align='center' bgcolor='#EADC0A' class='combat2' style='display:none;'><b>1</b></td>";
                        $html .= "<td align='center' bgcolor='#EADC0A'><b>I</b></td>";
                        $cekAbsensi = mysqli_query($mysqli, "SELECT * FROM `tb_absen` WHERE tanggal='$tanggal' AND nis='$hasil[nis]'");
                        $numAbsensi = mysqli_num_rows($cekAbsensi);
                        if ($numAbsensi == 0) {
                            $absensiTambah = "INSERT INTO `tb_absen` (`no`, `tanggal`, `kodeguru`, `nis`, `absen`, `keterangan`, `tahunpelajaran`) VALUES ('', '$tanggal', 'GURU25', '$hasil[nis]', 'I', 'Akumulasi >50%', '$tapel_global')";
                            mysqli_query($mysqli, $absensiTambah);
                        } else {
                            $updateAbsensi = mysqli_query($mysqli, "UPDATE `tb_absen` SET `absen` = 'I' WHERE `tb_absen`.`nis` = '$hasil[nis]' AND tanggal ='$tanggal'");
                        }
                        
                    } else if ($totalAlpa > $totalSakit && $totalAlpa > $totalIzin) {
                        $html .= "<td align='center' bgcolor='#EB5860' class='combat3' style='display:none;'><b>1</b></td>";
                        $html .= "<td align='center' bgcolor='#EB5860'><b>A</b></td>";
                        $cekAbsensi = mysqli_query($mysqli, "SELECT * FROM `tb_absen` WHERE tanggal='$tanggal' AND nis='$hasil[nis]'");
                        $numAbsensi = mysqli_num_rows($cekAbsensi);
                        if ($numAbsensi == 0) {
                            $absensiTambah = "INSERT INTO `tb_absen` (`no`, `tanggal`, `kodeguru`, `nis`, `absen`, `keterangan`, `tahunpelajaran`) VALUES ('', '$tanggal', 'GURU25', '$hasil[nis]', 'A', 'Akumulasi >50%', '$tapel_global')";
                            mysqli_query($mysqli, $absensiTambah);
                        } else {
                            $updateAbsensi = mysqli_query($mysqli, "UPDATE `tb_absen` SET `absen` = 'A' WHERE `tb_absen`.`nis` = '$hasil[nis]' AND tanggal ='$tanggal'");
                        }
                        
                    }
                }
            }
        }
        $n++;
    }
    $html .= "<td class='total-combat' align='center'></td>";
    $html .= "<td class='total-combat2'align='center'></td>";
    $html .= "<td class='total-combat3'align='center'></td>";
	    $html .= "<td class='total-combat4'align='center'></td>";

    //--Tutup While Keseluruhan
    $no++;
}
$html .= "</table><div class=line></div>";
///////////////////////////////////////////////////////////////
$html .= "<script>
$(document).ready(function () {
    $('tr').each(function () {
        var nihil = '-';
        var sum = 0;
        var sum2 = 0;
        var sum3 = 0;
        var sum4 = 0; // Inisialisasi sum4

        // SAKIT
        $(this).find('.combat').each(function () {
            var combat = $(this).text();
            if (!isNaN(combat) && combat.length !== 0) {
                sum += parseFloat(combat);
            }
        });
        
        // IZIN
        $(this).find('.combat2').each(function () {
            var combat2 = $(this).text();
            if (!isNaN(combat2) && combat2.length !== 0) {
                sum2 += parseFloat(combat2);
            }
        });

        // ALPA
        $(this).find('.combat3').each(function () {
            var combat3 = $(this).text();
            if (!isNaN(combat3) && combat3.length !== 0) {
                sum3 += parseFloat(combat3);
            }
        });

        // B (BARU)
        $(this).find('.combat4').each(function () {
            var combat4 = $(this).text();
            if (!isNaN(combat4) && combat4.length !== 0) {
                sum4 += parseFloat(combat4);
            }
        });

        // --- PENAMPILAN TOTAL ---

        if (sum >= 1) {
            $('.total-combat', this).html(sum).wrapInner('<strong />');
        } else {
            $('.total-combat', this).html(nihil);
        }

        if (sum2 >= 1) {
            $('.total-combat2', this).html(sum2).wrapInner('<strong />');
        } else {
            $('.total-combat2', this).html(nihil);
        }

        if (sum3 >= 1) {
            $('.total-combat3', this).html(sum3).wrapInner('<strong />');
        } else {
            $('.total-combat3', this).html(nihil);
        }

        // TAMPILKAN TOTAL B
        if (sum4 >= 1) {
            $('.total-combat4', this).html(sum4).wrapInner('<strong />');
        } else {
            $('.total-combat4', this).html(nihil);
        }
    });
});
</script>";
$callback = array(
    'data_absen' => $html
);
echo json_encode($callback);
?>