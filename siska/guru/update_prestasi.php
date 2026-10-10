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
$fotolama = $_POST["fotolama"];
$pesertadidik = implode(",", $_POST["pesertadidik"]); //foto
$query = "UPDATE tb_prestasi SET ";
//------------------------------------------------------------------------------------------------------------------------------------------------
if (isset($_POST["submit"])) {
    $error = $_FILES["dokum"]["error"]; // Menyimpan jumlah error ke variabel $error
    // Validasi error
    if ($error == 0) {
        $ukuran_dokum = $_FILES["dokum"]["size"]; // Menyimpan ukuran dokum ke variabel $ukuran_dokum
        // Validasi ukuran dokum
        if ($ukuran_dokum <= 1024 * 1024 * 2) {
            $nama_dokum = $_FILES["dokum"]["name"]; // Menyimpan nama dokum ke variabel $nama_dokum
            $format = pathinfo($nama_dokum, PATHINFO_EXTENSION); // Mendapatkan format dokum

            // Validasi format
            if (
                $format == "jpg" ||
                $format == "png" ||
                $format == "JPG" ||
                $format == "PNG" ||
                $format == "jpeg" ||
                $format == "JPEG"
            ) {
                $temp = explode(".", $_FILES["dokum"]["name"]);
                $newfilename =
                    date("Y-m-d-h_i_s") .
                    "_PRESTASI_" .
                    $guru .
                    "." .
                    end($temp);
                $upload = move_uploaded_file(
                    $_FILES["dokum"]["tmp_name"],
                    "../uploads/" . $newfilename
                );

                // Validasi upload (hasil true jika upload berhasil)
                if ($upload == true) {

                    $query .= "namaprestasi='$nama',jenis='$jenis',tingkatprestasi='$tingkat',juara='$juara',nis='$pesertadidik',namafoto='$newfilename' WHERE kodeprestasi='$kode',";
                    $query = substr($query, 0, strlen($query) - 1) . ";";
                    mysqli_query($mysqli, $query);
                    unlink("../uploads/" . $fotolama);
                    ?>
                <br><br><br><br><br><br><br><br><h1>Data Berhasil Diubah</h1>		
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
            // else validasi ukuran dokum
            echo "<script LANGUAGE='JavaScript'>
   					window.alert('Dokumentasi tidak boleh lebih dari 2048000 (2MB)');
    				window.location='prestasi.php';
    			</script>";
        }
    } else {

        // else validasi error
        $query2 = "UPDATE tb_prestasi SET ";
        $query2 .= "namaprestasi='$nama',jenis='$jenis',tingkatprestasi='$tingkat',juara='$juara',nis='$pesertadidik' WHERE kodeprestasi='$kode',";
        $query2 = substr($query2, 0, strlen($query2) - 1) . ";";
        mysqli_query($mysqli, $query2);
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
    }
}

?>
