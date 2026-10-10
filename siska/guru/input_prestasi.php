<link rel="stylesheet" type="text/css" href="../loader.css">
<?php
include "../conn.php";
$kode = $_POST["kodeprestasi"];
$tanggal = $_POST["tanggal"]; //namaprestasi
$tapel = $_POST["tapel"]; //namaprestasi
$nama = $_POST["nama"]; //jenis akademik
$jenis = $_POST["jenis"]; //jenis juara
$tingkat = $_POST["tingkat"]; //jenis tingkat
$juara = $_POST["juara"]; //kodeguru
$guru = $_POST["guru"]; //nis
$pesertadidik = implode(",", $_POST["pesertadidik"]); //foto
$query = "INSERT INTO tb_prestasi VALUES";
$cekPrestasi = mysqli_query($mysqli,"SELECT * FROM `tb_prestasi` WHERE kodeprestasi='$kode'");
if(mysqli_num_rows($cekPrestasi) == 1) {
$kode = $kode."-".date("ymdhis");
}else{
$kode = $kode;	
}
if (isset($_POST["submit"])) {
    $error = $_FILES["dokumentasi"]["error"]; // Menyimpan jumlah error ke variabel $error
    // Validasi error
    if ($error == 0) {
        $ukuran_dokumentasi = $_FILES["dokumentasi"]["size"]; // Menyimpan ukuran dokumentasi ke variabel $ukuran_dokumentasi
        // Validasi ukuran dokumentasi
        if ($ukuran_dokumentasi <= 1024 * 1024 * 2) {
            $nama_dokumentasi = $_FILES["dokumentasi"]["name"]; // Menyimpan nama dokumentasi ke variabel $nama_dokumentasi
            $format = pathinfo($nama_dokumentasi, PATHINFO_EXTENSION); // Mendapatkan format dokumentasi

            // Validasi format
            if (
                $format == "jpg" ||
                $format == "png" ||
                $format == "JPG" ||
                $format == "PNG" ||
                $format == "jpeg" ||
                $format == "JPEG"
            ) {
                $temp = explode(".", $_FILES["dokumentasi"]["name"]);
                $newfilename =
                    date("Y-m-d-h_i_s") .
                    "_PRESTASI_" .
                    $guru .
                    "." .
                    end($temp);
                $upload = move_uploaded_file(
                    $_FILES["dokumentasi"]["tmp_name"],
                    "../uploads/" . $newfilename
                );

                // Validasi upload (hasil true jika upload berhasil)
                if ($upload == true) {

                    $query .=
                        "('" .
                        $kode .
                        "','" .
                        $nama .
                        "','" .
                        $jenis .
                        "','" .
                        $juara .
                        "','" .
                        $tingkat .
                        "','" .
                        $guru .
                        "','" .
                        $pesertadidik .
                        "','" .
                        $newfilename .
                        "','" .
                        $tanggal .
                        "','" .
                        $tapel .
                        "'),";
                    $query = substr($query, 0, strlen($query) - 1) . ";";
                   mysqli_query($mysqli, $query);
					?>
                <br><br><br><br><br><br><br><br><h1>Data Berhasil Disimpan</h1>		
                <div class="loader2">Loading...</div>
                <span id="counter" hidden>3</span>
                <script type="text/javascript">
                 function countdown() {
                    var i = document.getElementById('counter');
                    i.innerHTML = parseInt(i.innerHTML)-1;
                 if (parseInt(i.innerHTML)<=0) {
                  window.location='prestasi.php';
                  window.close();
                 }
                }
                setInterval(function(){ countdown(); },1000);
				</script>
				<?php
                } else {
                    // else upload gagal
                    echo "<script type='text/javascript'>alert('Upload Gagal, Coba Lagi');window.location='prestasi.php';</script>";
                }
            } else {
                // else validasi format
                echo "<script LANGUAGE='JavaScript'>
   					window.alert('File yang diizinkan adalah JPG atau PNG');
    				window.location='prestasi.php';
    			</script>";
            }
        } else {
            // else validasi ukuran dokumentasi
            echo "<script LANGUAGE='JavaScript'>
   					window.alert('Dokumentasi tidak boleh lebih dari 2048000 (2MB)');
    				window.location='prestasi.php';
    			</script>";
        }
    } else {
        // else validasi error
        $notes =
            "Ditemukan " .
            $error .
            " masalah. Silahkan periksa kembali Ukuran atau Jenis Foto";
        echo "<script LANGUAGE='JavaScript'>
   					window.alert('$notes');
    				window.location='prestasi.php';
    			</script>";
    }
}

?>
