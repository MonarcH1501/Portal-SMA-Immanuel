<?php
include "../conn.php";
if (isset($_POST["sikap1"])) {
    $sikap1 = $_POST["sikap1"];
    $sql1 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap1 .
            "'"
    );
    $html = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data = mysqli_fetch_array($sql1)) {
        $html .=
            "<option value='" .
            $data["kodepelanggaran"] .
            "'>" .
            $data["namapelanggaran"] .
            "</option>";
    }
    $callback1 = ["data_dropdown1" => $html];
    echo json_encode($callback1);
} elseif (isset($_POST["sikap2"])) {
    $sikap2 = $_POST["sikap2"];
    $sql2 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap2 .
            "'"
    );
    $html2 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data2 = mysqli_fetch_array($sql2)) {
        $html2 .=
            "<option value='" .
            $data2["kodepelanggaran"] .
            "'>" .
            $data2["namapelanggaran"] .
            "</option>";
    }
    $callback2 = ["data_dropdown2" => $html2];
    echo json_encode($callback2);
} elseif (isset($_POST["sikap3"])) {
    $sikap3 = $_POST["sikap3"];
    $sql3 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap3 .
            "'"
    );
    $html3 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data3 = mysqli_fetch_array($sql3)) {
        $html3 .=
            "<option value='" .
            $data3["kodepelanggaran"] .
            "'>" .
            $data3["namapelanggaran"] .
            "</option>";
    }
    $callback3 = ["data_dropdown3" => $html3];
    echo json_encode($callback3);
} elseif (isset($_POST["sikap4"])) {
    $sikap4 = $_POST["sikap4"];
    $sql4 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap4 .
            "'"
    );
    $html4 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data4 = mysqli_fetch_array($sql4)) {
        $html4 .=
            "<option value='" .
            $data4["kodepelanggaran"] .
            "'>" .
            $data4["namapelanggaran"] .
            "</option>";
    }
    $callback4 = ["data_dropdown4" => $html4];
    echo json_encode($callback4);
} elseif (isset($_POST["sikap5"])) {
    $sikap5 = $_POST["sikap5"];
    $sql5 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap5 .
            "'"
    );
    $html5 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data5 = mysqli_fetch_array($sql5)) {
        $html5 .=
            "<option value='" .
            $data5["kodepelanggaran"] .
            "'>" .
            $data5["namapelanggaran"] .
            "</option>";
    }
    $callback5 = ["data_dropdown5" => $html5];
    echo json_encode($callback5);
} elseif (isset($_POST["sikap6"])) {
    $sikap6 = $_POST["sikap6"];
    $sql6 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap6 .
            "'"
    );
    $html6 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data6 = mysqli_fetch_array($sql6)) {
        $html6 .=
            "<option value='" .
            $data6["kodepelanggaran"] .
            "'>" .
            $data6["namapelanggaran"] .
            "</option>";
    }
    $callback6 = ["data_dropdown6" => $html6];
    echo json_encode($callback6);
} elseif (isset($_POST["sikap7"])) {
    $sikap7 = $_POST["sikap7"];
    $sql7 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap7 .
            "'"
    );
    $html7 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data7 = mysqli_fetch_array($sql7)) {
        $html7 .=
            "<option value='" .
            $data7["kodepelanggaran"] .
            "'>" .
            $data7["namapelanggaran"] .
            "</option>";
    }
    $callback7 = ["data_dropdown7" => $html7];
    echo json_encode($callback7);
} elseif (isset($_POST["sikap8"])) {
    $sikap8 = $_POST["sikap8"];
    $sql8 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap8 .
            "'"
    );
    $html8 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data8 = mysqli_fetch_array($sql8)) {
        $html8 .=
            "<option value='" .
            $data8["kodepelanggaran"] .
            "'>" .
            $data8["namapelanggaran"] .
            "</option>";
    }
    $callback8 = ["data_dropdown8" => $html8];
    echo json_encode($callback8);
} elseif (isset($_POST["sikap9"])) {
    $sikap9 = $_POST["sikap9"];
    $sql9 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap9 .
            "'"
    );
    $html9 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data9 = mysqli_fetch_array($sql9)) {
        $html9 .=
            "<option value='" .
            $data9["kodepelanggaran"] .
            "'>" .
            $data9["namapelanggaran"] .
            "</option>";
    }
    $callback9 = ["data_dropdown9" => $html9];
    echo json_encode($callback9);
} elseif (isset($_POST["sikap10"])) {
    $sikap10 = $_POST["sikap10"];
    $sql10 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap10 .
            "'"
    );
    $html10 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data10 = mysqli_fetch_array($sql10)) {
        $html10 .=
            "<option value='" .
            $data10["kodepelanggaran"] .
            "'>" .
            $data10["namapelanggaran"] .
            "</option>";
    }
    $callback10 = ["data_dropdown10" => $html10];
    echo json_encode($callback10);
} elseif (isset($_POST["sikap11"])) {
    $sikap11 = $_POST["sikap11"];
    $sql11 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap11 .
            "'"
    );
    $html11 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data11 = mysqli_fetch_array($sql11)) {
        $html11 .=
            "<option value='" .
            $data11["kodepelanggaran"] .
            "'>" .
            $data11["namapelanggaran"] .
            "</option>";
    }
    $callback11 = ["data_dropdown11" => $html11];
    echo json_encode($callback11);
} elseif (isset($_POST["sikap12"])) {
    $sikap12 = $_POST["sikap12"];
    $sql12 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap12 .
            "'"
    );
    $html12 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data12 = mysqli_fetch_array($sql12)) {
        $html12 .=
            "<option value='" .
            $data12["kodepelanggaran"] .
            "'>" .
            $data12["namapelanggaran"] .
            "</option>";
    }
    $callback12 = ["data_dropdown12" => $html12];
    echo json_encode($callback12);
} elseif (isset($_POST["sikap13"])) {
    $sikap13 = $_POST["sikap13"];
    $sql13 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap13 .
            "'"
    );
    $html13 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data13 = mysqli_fetch_array($sql13)) {
        $html13 .=
            "<option value='" .
            $data13["kodepelanggaran"] .
            "'>" .
            $data13["namapelanggaran"] .
            "</option>";
    }
    $callback13 = ["data_dropdown13" => $html13];
    echo json_encode($callback13);
} elseif (isset($_POST["sikap14"])) {
    $sikap14 = $_POST["sikap14"];
    $sql14 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap14 .
            "'"
    );
    $html14 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data14 = mysqli_fetch_array($sql14)) {
        $html14 .=
            "<option value='" .
            $data14["kodepelanggaran"] .
            "'>" .
            $data14["namapelanggaran"] .
            "</option>";
    }
    $callback14 = ["data_dropdown14" => $html14];
    echo json_encode($callback14);
} elseif (isset($_POST["sikap15"])) {
    $sikap15 = $_POST["sikap15"];
    $sql15 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap15 .
            "'"
    );
    $html15 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data15 = mysqli_fetch_array($sql15)) {
        $html15 .=
            "<option value='" .
            $data15["kodepelanggaran"] .
            "'>" .
            $data15["namapelanggaran"] .
            "</option>";
    }
    $callback15 = ["data_dropdown15" => $html15];
    echo json_encode($callback15);
} elseif (isset($_POST["sikap16"])) {
    $sikap16 = $_POST["sikap16"];
    $sql16 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap16 .
            "'"
    );
    $html16 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data16 = mysqli_fetch_array($sql16)) {
        $html16 .=
            "<option value='" .
            $data16["kodepelanggaran"] .
            "'>" .
            $data16["namapelanggaran"] .
            "</option>";
    }
    $callback16 = ["data_dropdown16" => $html16];
    echo json_encode($callback16);
} elseif (isset($_POST["sikap17"])) {
    $sikap17 = $_POST["sikap17"];
    $sql17 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap17 .
            "'"
    );
    $html17 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data17 = mysqli_fetch_array($sql17)) {
        $html17 .=
            "<option value='" .
            $data17["kodepelanggaran"] .
            "'>" .
            $data17["namapelanggaran"] .
            "</option>";
    }
    $callback17 = ["data_dropdown17" => $html17];
    echo json_encode($callback17);
} elseif (isset($_POST["sikap18"])) {
    $sikap18 = $_POST["sikap18"];
    $sql18 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap18 .
            "'"
    );
    $html18 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data18 = mysqli_fetch_array($sql18)) {
        $html18 .=
            "<option value='" .
            $data18["kodepelanggaran"] .
            "'>" .
            $data18["namapelanggaran"] .
            "</option>";
    }
    $callback18 = ["data_dropdown18" => $html18];
    echo json_encode($callback18);
} elseif (isset($_POST["sikap19"])) {
    $sikap19 = $_POST["sikap19"];
    $sql19 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap19 .
            "'"
    );
    $html19 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data19 = mysqli_fetch_array($sql19)) {
        $html19 .=
            "<option value='" .
            $data19["kodepelanggaran"] .
            "'>" .
            $data19["namapelanggaran"] .
            "</option>";
    }
    $callback19 = ["data_dropdown19" => $html19];
    echo json_encode($callback19);
} elseif (isset($_POST["sikap20"])) {
    $sikap20 = $_POST["sikap20"];
    $sql20 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap20 .
            "'"
    );
    $html20 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data20 = mysqli_fetch_array($sql20)) {
        $html20 .=
            "<option value='" .
            $data20["kodepelanggaran"] .
            "'>" .
            $data20["namapelanggaran"] .
            "</option>";
    }
    $callback20 = ["data_dropdown20" => $html20];
    echo json_encode($callback20);
} elseif (isset($_POST["sikap21"])) {
    $sikap21 = $_POST["sikap21"];
    $sql21 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap21 .
            "'"
    );
    $html21 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data21 = mysqli_fetch_array($sql21)) {
        $html21 .=
            "<option value='" .
            $data21["kodepelanggaran"] .
            "'>" .
            $data21["namapelanggaran"] .
            "</option>";
    }
    $callback21 = ["data_dropdown21" => $html21];
    echo json_encode($callback21);
} elseif (isset($_POST["sikap22"])) {
    $sikap22 = $_POST["sikap22"];
    $sql22 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap22 .
            "'"
    );
    $html22 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data22 = mysqli_fetch_array($sql22)) {
        $html22 .=
            "<option value='" .
            $data22["kodepelanggaran"] .
            "'>" .
            $data22["namapelanggaran"] .
            "</option>";
    }
    $callback22 = ["data_dropdown22" => $html22];
    echo json_encode($callback22);
} elseif (isset($_POST["sikap23"])) {
    $sikap23 = $_POST["sikap23"];
    $sql23 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap23 .
            "'"
    );
    $html23 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data23 = mysqli_fetch_array($sql23)) {
        $html23 .=
            "<option value='" .
            $data23["kodepelanggaran"] .
            "'>" .
            $data23["namapelanggaran"] .
            "</option>";
    }
    $callback23 = ["data_dropdown23" => $html23];
    echo json_encode($callback23);
} elseif (isset($_POST["sikap24"])) {
    $sikap24 = $_POST["sikap24"];
    $sql24 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap24 .
            "'"
    );
    $html24 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data24 = mysqli_fetch_array($sql24)) {
        $html24 .=
            "<option value='" .
            $data24["kodepelanggaran"] .
            "'>" .
            $data24["namapelanggaran"] .
            "</option>";
    }
    $callback24 = ["data_dropdown24" => $html24];
    echo json_encode($callback24);
} elseif (isset($_POST["sikap25"])) {
    $sikap25 = $_POST["sikap25"];
    $sql25 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap25 .
            "'"
    );
    $html25 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data25 = mysqli_fetch_array($sql25)) {
        $html25 .=
            "<option value='" .
            $data25["kodepelanggaran"] .
            "'>" .
            $data25["namapelanggaran"] .
            "</option>";
    }
    $callback25 = ["data_dropdown25" => $html25];
    echo json_encode($callback25);
} elseif (isset($_POST["sikap26"])) {
    $sikap26 = $_POST["sikap26"];
    $sql26 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap26 .
            "'"
    );
    $html26 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data26 = mysqli_fetch_array($sql26)) {
        $html26 .=
            "<option value='" .
            $data26["kodepelanggaran"] .
            "'>" .
            $data26["namapelanggaran"] .
            "</option>";
    }
    $callback26 = ["data_dropdown26" => $html26];
    echo json_encode($callback26);
} elseif (isset($_POST["sikap27"])) {
    $sikap27 = $_POST["sikap27"];
    $sql27 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap27 .
            "'"
    );
    $html27 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data27 = mysqli_fetch_array($sql27)) {
        $html27 .=
            "<option value='" .
            $data27["kodepelanggaran"] .
            "'>" .
            $data27["namapelanggaran"] .
            "</option>";
    }
    $callback27 = ["data_dropdown27" => $html27];
    echo json_encode($callback27);
} elseif (isset($_POST["sikap28"])) {
    $sikap28 = $_POST["sikap28"];
    $sql28 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap28 .
            "'"
    );
    $html28 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data28 = mysqli_fetch_array($sql28)) {
        $html28 .=
            "<option value='" .
            $data28["kodepelanggaran"] .
            "'>" .
            $data28["namapelanggaran"] .
            "</option>";
    }
    $callback28 = ["data_dropdown28" => $html28];
    echo json_encode($callback28);
} elseif (isset($_POST["sikap29"])) {
    $sikap29 = $_POST["sikap29"];
    $sql29 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap29 .
            "'"
    );
    $html29 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data29 = mysqli_fetch_array($sql29)) {
        $html29 .=
            "<option value='" .
            $data29["kodepelanggaran"] .
            "'>" .
            $data29["namapelanggaran"] .
            "</option>";
    }
    $callback29 = ["data_dropdown29" => $html29];
    echo json_encode($callback29);
} elseif (isset($_POST["sikap30"])) {
    $sikap30 = $_POST["sikap30"];
    $sql30 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap30 .
            "'"
    );
    $html30 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data30 = mysqli_fetch_array($sql30)) {
        $html30 .=
            "<option value='" .
            $data30["kodepelanggaran"] .
            "'>" .
            $data30["namapelanggaran"] .
            "</option>";
    }
    $callback30 = ["data_dropdown30" => $html30];
    echo json_encode($callback30);
} elseif (isset($_POST["sikap31"])) {
    $sikap31 = $_POST["sikap31"];
    $sql31 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap31 .
            "'"
    );
    $html31 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data31 = mysqli_fetch_array($sql31)) {
        $html31 .=
            "<option value='" .
            $data31["kodepelanggaran"] .
            "'>" .
            $data31["namapelanggaran"] .
            "</option>";
    }
    $callback31 = ["data_dropdown31" => $html31];
    echo json_encode($callback31);
} elseif (isset($_POST["sikap32"])) {
    $sikap32 = $_POST["sikap32"];
    $sql32 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap32 .
            "'"
    );
    $html32 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data32 = mysqli_fetch_array($sql32)) {
        $html32 .=
            "<option value='" .
            $data32["kodepelanggaran"] .
            "'>" .
            $data32["namapelanggaran"] .
            "</option>";
    }
    $callback32 = ["data_dropdown32" => $html32];
    echo json_encode($callback32);
} elseif (isset($_POST["sikap33"])) {
    $sikap33 = $_POST["sikap33"];
    $sql33 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap33 .
            "'"
    );
    $html33 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data33 = mysqli_fetch_array($sql33)) {
        $html33 .=
            "<option value='" .
            $data33["kodepelanggaran"] .
            "'>" .
            $data33["namapelanggaran"] .
            "</option>";
    }
    $callback33 = ["data_dropdown33" => $html33];
    echo json_encode($callback33);
} elseif (isset($_POST["sikap34"])) {
    $sikap34 = $_POST["sikap34"];
    $sql34 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap34 .
            "'"
    );
    $html34 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data34 = mysqli_fetch_array($sql34)) {
        $html34 .=
            "<option value='" .
            $data34["kodepelanggaran"] .
            "'>" .
            $data34["namapelanggaran"] .
            "</option>";
    }
    $callback34 = ["data_dropdown34" => $html34];
    echo json_encode($callback34);
} elseif (isset($_POST["sikap35"])) {
    $sikap35 = $_POST["sikap35"];
    $sql35 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap35 .
            "'"
    );
    $html35 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data35 = mysqli_fetch_array($sql35)) {
        $html35 .=
            "<option value='" .
            $data35["kodepelanggaran"] .
            "'>" .
            $data35["namapelanggaran"] .
            "</option>";
    }
    $callback35 = ["data_dropdown35" => $html35];
    echo json_encode($callback35);
} elseif (isset($_POST["sikap36"])) {
    $sikap36 = $_POST["sikap36"];
    $sql36 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap36 .
            "'"
    );
    $html36 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data36 = mysqli_fetch_array($sql36)) {
        $html36 .=
            "<option value='" .
            $data36["kodepelanggaran"] .
            "'>" .
            $data36["namapelanggaran"] .
            "</option>";
    }
    $callback36 = ["data_dropdown36" => $html36];
    echo json_encode($callback36);
} elseif (isset($_POST["sikap37"])) {
    $sikap37 = $_POST["sikap37"];
    $sql37 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap37 .
            "'"
    );
    $html37 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data37 = mysqli_fetch_array($sql37)) {
        $html37 .=
            "<option value='" .
            $data37["kodepelanggaran"] .
            "'>" .
            $data37["namapelanggaran"] .
            "</option>";
    }
    $callback37 = ["data_dropdown37" => $html37];
    echo json_encode($callback37);
} elseif (isset($_POST["sikap38"])) {
    $sikap38 = $_POST["sikap38"];
    $sql38 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap38 .
            "'"
    );
    $html38 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data38 = mysqli_fetch_array($sql38)) {
        $html38 .=
            "<option value='" .
            $data38["kodepelanggaran"] .
            "'>" .
            $data38["namapelanggaran"] .
            "</option>";
    }
    $callback38 = ["data_dropdown38" => $html38];
    echo json_encode($callback38);
} elseif (isset($_POST["sikap39"])) {
    $sikap39 = $_POST["sikap39"];
    $sql39 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap39 .
            "'"
    );
    $html39 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data39 = mysqli_fetch_array($sql39)) {
        $html39 .=
            "<option value='" .
            $data39["kodepelanggaran"] .
            "'>" .
            $data39["namapelanggaran"] .
            "</option>";
    }
    $callback39 = ["data_dropdown39" => $html39];
    echo json_encode($callback39);
} elseif (isset($_POST["sikap40"])) {
    $sikap40 = $_POST["sikap40"];
    $sql40 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap40 .
            "'"
    );
    $html40 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data40 = mysqli_fetch_array($sql40)) {
        $html40 .=
            "<option value='" .
            $data40["kodepelanggaran"] .
            "'>" .
            $data40["namapelanggaran"] .
            "</option>";
    }
    $callback40 = ["data_dropdown40" => $html40];
    echo json_encode($callback40);
} elseif (isset($_POST["sikap41"])) {
    $sikap41 = $_POST["sikap41"];
    $sql41 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap41 .
            "'"
    );
    $html41 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data41 = mysqli_fetch_array($sql41)) {
        $html41 .=
            "<option value='" .
            $data41["kodepelanggaran"] .
            "'>" .
            $data41["namapelanggaran"] .
            "</option>";
    }
    $callback41 = ["data_dropdown41" => $html41];
    echo json_encode($callback41);
} elseif (isset($_POST["sikap42"])) {
    $sikap42 = $_POST["sikap42"];
    $sql42 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap42 .
            "'"
    );
    $html42 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data42 = mysqli_fetch_array($sql42)) {
        $html42 .=
            "<option value='" .
            $data42["kodepelanggaran"] .
            "'>" .
            $data42["namapelanggaran"] .
            "</option>";
    }
    $callback42 = ["data_dropdown42" => $html42];
    echo json_encode($callback42);
} elseif (isset($_POST["sikap43"])) {
    $sikap43 = $_POST["sikap43"];
    $sql43 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap43 .
            "'"
    );
    $html43 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data43 = mysqli_fetch_array($sql43)) {
        $html43 .=
            "<option value='" .
            $data43["kodepelanggaran"] .
            "'>" .
            $data43["namapelanggaran"] .
            "</option>";
    }
    $callback43 = ["data_dropdown43" => $html43];
    echo json_encode($callback43);
} elseif (isset($_POST["sikap44"])) {
    $sikap44 = $_POST["sikap44"];
    $sql44 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap44 .
            "'"
    );
    $html44 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data44 = mysqli_fetch_array($sql44)) {
        $html44 .=
            "<option value='" .
            $data44["kodepelanggaran"] .
            "'>" .
            $data44["namapelanggaran"] .
            "</option>";
    }
    $callback44 = ["data_dropdown44" => $html44];
    echo json_encode($callback44);
} elseif (isset($_POST["sikap45"])) {
    $sikap45 = $_POST["sikap45"];
    $sql45 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap45 .
            "'"
    );
    $html45 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data45 = mysqli_fetch_array($sql45)) {
        $html45 .=
            "<option value='" .
            $data45["kodepelanggaran"] .
            "'>" .
            $data45["namapelanggaran"] .
            "</option>";
    }
    $callback45 = ["data_dropdown45" => $html45];
    echo json_encode($callback45);
} elseif (isset($_POST["sikap46"])) {
    $sikap46 = $_POST["sikap46"];
    $sql46 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap46 .
            "'"
    );
    $html46 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data46 = mysqli_fetch_array($sql46)) {
        $html46 .=
            "<option value='" .
            $data46["kodepelanggaran"] .
            "'>" .
            $data46["namapelanggaran"] .
            "</option>";
    }
    $callback46 = ["data_dropdown46" => $html46];
    echo json_encode($callback46);
} elseif (isset($_POST["sikap47"])) {
    $sikap47 = $_POST["sikap47"];
    $sql47 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap47 .
            "'"
    );
    $html47 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data47 = mysqli_fetch_array($sql47)) {
        $html47 .=
            "<option value='" .
            $data47["kodepelanggaran"] .
            "'>" .
            $data47["namapelanggaran"] .
            "</option>";
    }
    $callback47 = ["data_dropdown47" => $html47];
    echo json_encode($callback47);
} elseif (isset($_POST["sikap48"])) {
    $sikap48 = $_POST["sikap48"];
    $sql48 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap48 .
            "'"
    );
    $html48 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data48 = mysqli_fetch_array($sql48)) {
        $html48 .=
            "<option value='" .
            $data48["kodepelanggaran"] .
            "'>" .
            $data48["namapelanggaran"] .
            "</option>";
    }
    $callback48 = ["data_dropdown48" => $html48];
    echo json_encode($callback48);
} elseif (isset($_POST["sikap49"])) {
    $sikap49 = $_POST["sikap49"];
    $sql49 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap49 .
            "'"
    );
    $html49 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data49 = mysqli_fetch_array($sql49)) {
        $html49 .=
            "<option value='" .
            $data49["kodepelanggaran"] .
            "'>" .
            $data49["namapelanggaran"] .
            "</option>";
    }
    $callback49 = ["data_dropdown49" => $html49];
    echo json_encode($callback49);
} elseif (isset($_POST["sikap50"])) {
    $sikap50 = $_POST["sikap50"];
    $sql50 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap50 .
            "'"
    );
    $html50 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data50 = mysqli_fetch_array($sql50)) {
        $html50 .=
            "<option value='" .
            $data50["kodepelanggaran"] .
            "'>" .
            $data50["namapelanggaran"] .
            "</option>";
    }
    $callback50 = ["data_dropdown50" => $html50];
    echo json_encode($callback50);
} elseif (isset($_POST["sikap51"])) {
    $sikap51 = $_POST["sikap51"];
    $sql51 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap51 .
            "'"
    );
    $html51 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data51 = mysqli_fetch_array($sql51)) {
        $html51 .=
            "<option value='" .
            $data51["kodepelanggaran"] .
            "'>" .
            $data51["namapelanggaran"] .
            "</option>";
    }
    $callback51 = ["data_dropdown51" => $html51];
    echo json_encode($callback51);
} elseif (isset($_POST["sikap52"])) {
    $sikap52 = $_POST["sikap52"];
    $sql52 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap52 .
            "'"
    );
    $html52 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data52 = mysqli_fetch_array($sql52)) {
        $html52 .=
            "<option value='" .
            $data52["kodepelanggaran"] .
            "'>" .
            $data52["namapelanggaran"] .
            "</option>";
    }
    $callback52 = ["data_dropdown52" => $html52];
    echo json_encode($callback52);
} elseif (isset($_POST["sikap53"])) {
    $sikap53 = $_POST["sikap53"];
    $sql53 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap53 .
            "'"
    );
    $html53 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data53 = mysqli_fetch_array($sql53)) {
        $html53 .=
            "<option value='" .
            $data53["kodepelanggaran"] .
            "'>" .
            $data53["namapelanggaran"] .
            "</option>";
    }
    $callback53 = ["data_dropdown53" => $html53];
    echo json_encode($callback53);
} elseif (isset($_POST["sikap54"])) {
    $sikap54 = $_POST["sikap54"];
    $sql54 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap54 .
            "'"
    );
    $html54 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data54 = mysqli_fetch_array($sql54)) {
        $html54 .=
            "<option value='" .
            $data54["kodepelanggaran"] .
            "'>" .
            $data54["namapelanggaran"] .
            "</option>";
    }
    $callback54 = ["data_dropdown54" => $html54];
    echo json_encode($callback54);
} elseif (isset($_POST["sikap55"])) {
    $sikap55 = $_POST["sikap55"];
    $sql55 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap55 .
            "'"
    );
    $html55 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data55 = mysqli_fetch_array($sql55)) {
        $html55 .=
            "<option value='" .
            $data55["kodepelanggaran"] .
            "'>" .
            $data55["namapelanggaran"] .
            "</option>";
    }
    $callback55 = ["data_dropdown55" => $html55];
    echo json_encode($callback55);
} elseif (isset($_POST["sikap56"])) {
    $sikap56 = $_POST["sikap56"];
    $sql56 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap56 .
            "'"
    );
    $html56 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data56 = mysqli_fetch_array($sql56)) {
        $html56 .=
            "<option value='" .
            $data56["kodepelanggaran"] .
            "'>" .
            $data56["namapelanggaran"] .
            "</option>";
    }
    $callback56 = ["data_dropdown56" => $html56];
    echo json_encode($callback56);
} elseif (isset($_POST["sikap57"])) {
    $sikap57 = $_POST["sikap57"];
    $sql57 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap57 .
            "'"
    );
    $html57 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data57 = mysqli_fetch_array($sql57)) {
        $html57 .=
            "<option value='" .
            $data57["kodepelanggaran"] .
            "'>" .
            $data57["namapelanggaran"] .
            "</option>";
    }
    $callback57 = ["data_dropdown57" => $html57];
    echo json_encode($callback57);
} elseif (isset($_POST["sikap58"])) {
    $sikap58 = $_POST["sikap58"];
    $sql58 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap58 .
            "'"
    );
    $html58 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data58 = mysqli_fetch_array($sql58)) {
        $html58 .=
            "<option value='" .
            $data58["kodepelanggaran"] .
            "'>" .
            $data58["namapelanggaran"] .
            "</option>";
    }
    $callback58 = ["data_dropdown58" => $html58];
    echo json_encode($callback58);
} elseif (isset($_POST["sikap59"])) {
    $sikap59 = $_POST["sikap59"];
    $sql59 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap59 .
            "'"
    );
    $html59 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data59 = mysqli_fetch_array($sql59)) {
        $html59 .=
            "<option value='" .
            $data59["kodepelanggaran"] .
            "'>" .
            $data59["namapelanggaran"] .
            "</option>";
    }
    $callback59 = ["data_dropdown59" => $html59];
    echo json_encode($callback59);
} elseif (isset($_POST["sikap60"])) {
    $sikap60 = $_POST["sikap60"];
    $sql60 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap60 .
            "'"
    );
    $html60 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data60 = mysqli_fetch_array($sql60)) {
        $html60 .=
            "<option value='" .
            $data60["kodepelanggaran"] .
            "'>" .
            $data60["namapelanggaran"] .
            "</option>";
    }
    $callback60 = ["data_dropdown60" => $html60];
    echo json_encode($callback60);
} elseif (isset($_POST["sikap61"])) {
    $sikap61 = $_POST["sikap61"];
    $sql61 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap61 .
            "'"
    );
    $html61 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data61 = mysqli_fetch_array($sql61)) {
        $html61 .=
            "<option value='" .
            $data61["kodepelanggaran"] .
            "'>" .
            $data61["namapelanggaran"] .
            "</option>";
    }
    $callback61 = ["data_dropdown61" => $html61];
    echo json_encode($callback61);
} elseif (isset($_POST["sikap62"])) {
    $sikap62 = $_POST["sikap62"];
    $sql62 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap62 .
            "'"
    );
    $html62 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data62 = mysqli_fetch_array($sql62)) {
        $html62 .=
            "<option value='" .
            $data62["kodepelanggaran"] .
            "'>" .
            $data62["namapelanggaran"] .
            "</option>";
    }
    $callback62 = ["data_dropdown62" => $html62];
    echo json_encode($callback62);
} elseif (isset($_POST["sikap63"])) {
    $sikap63 = $_POST["sikap63"];
    $sql63 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap63 .
            "'"
    );
    $html63 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data63 = mysqli_fetch_array($sql63)) {
        $html63 .=
            "<option value='" .
            $data63["kodepelanggaran"] .
            "'>" .
            $data63["namapelanggaran"] .
            "</option>";
    }
    $callback63 = ["data_dropdown63" => $html63];
    echo json_encode($callback63);
} elseif (isset($_POST["sikap64"])) {
    $sikap64 = $_POST["sikap64"];
    $sql64 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap64 .
            "'"
    );
    $html64 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data64 = mysqli_fetch_array($sql64)) {
        $html64 .=
            "<option value='" .
            $data64["kodepelanggaran"] .
            "'>" .
            $data64["namapelanggaran"] .
            "</option>";
    }
    $callback64 = ["data_dropdown64" => $html64];
    echo json_encode($callback64);
} elseif (isset($_POST["sikap65"])) {
    $sikap65 = $_POST["sikap65"];
    $sql65 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap65 .
            "'"
    );
    $html65 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data65 = mysqli_fetch_array($sql65)) {
        $html65 .=
            "<option value='" .
            $data65["kodepelanggaran"] .
            "'>" .
            $data65["namapelanggaran"] .
            "</option>";
    }
    $callback65 = ["data_dropdown65" => $html65];
    echo json_encode($callback65);
} elseif (isset($_POST["sikap66"])) {
    $sikap66 = $_POST["sikap66"];
    $sql66 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap66 .
            "'"
    );
    $html66 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data66 = mysqli_fetch_array($sql66)) {
        $html66 .=
            "<option value='" .
            $data66["kodepelanggaran"] .
            "'>" .
            $data66["namapelanggaran"] .
            "</option>";
    }
    $callback66 = ["data_dropdown66" => $html66];
    echo json_encode($callback66);
} elseif (isset($_POST["sikap67"])) {
    $sikap67 = $_POST["sikap67"];
    $sql67 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap67 .
            "'"
    );
    $html67 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data67 = mysqli_fetch_array($sql67)) {
        $html67 .=
            "<option value='" .
            $data67["kodepelanggaran"] .
            "'>" .
            $data67["namapelanggaran"] .
            "</option>";
    }
    $callback67 = ["data_dropdown67" => $html67];
    echo json_encode($callback67);
} elseif (isset($_POST["sikap68"])) {
    $sikap68 = $_POST["sikap68"];
    $sql68 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap68 .
            "'"
    );
    $html68 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data68 = mysqli_fetch_array($sql68)) {
        $html68 .=
            "<option value='" .
            $data68["kodepelanggaran"] .
            "'>" .
            $data68["namapelanggaran"] .
            "</option>";
    }
    $callback68 = ["data_dropdown68" => $html68];
    echo json_encode($callback68);
} elseif (isset($_POST["sikap69"])) {
    $sikap69 = $_POST["sikap69"];
    $sql69 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap69 .
            "'"
    );
    $html69 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data69 = mysqli_fetch_array($sql69)) {
        $html69 .=
            "<option value='" .
            $data69["kodepelanggaran"] .
            "'>" .
            $data69["namapelanggaran"] .
            "</option>";
    }
    $callback69 = ["data_dropdown69" => $html69];
    echo json_encode($callback69);
} elseif (isset($_POST["sikap70"])) {
    $sikap70 = $_POST["sikap70"];
    $sql70 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap70 .
            "'"
    );
    $html70 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data70 = mysqli_fetch_array($sql70)) {
        $html70 .=
            "<option value='" .
            $data70["kodepelanggaran"] .
            "'>" .
            $data70["namapelanggaran"] .
            "</option>";
    }
    $callback70 = ["data_dropdown70" => $html70];
    echo json_encode($callback70);
} elseif (isset($_POST["sikap71"])) {
    $sikap71 = $_POST["sikap71"];
    $sql71 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap71 .
            "'"
    );
    $html71 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data71 = mysqli_fetch_array($sql71)) {
        $html71 .=
            "<option value='" .
            $data71["kodepelanggaran"] .
            "'>" .
            $data71["namapelanggaran"] .
            "</option>";
    }
    $callback71 = ["data_dropdown71" => $html71];
    echo json_encode($callback71);
} elseif (isset($_POST["sikap72"])) {
    $sikap72 = $_POST["sikap72"];
    $sql72 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap72 .
            "'"
    );
    $html72 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data72 = mysqli_fetch_array($sql72)) {
        $html72 .=
            "<option value='" .
            $data72["kodepelanggaran"] .
            "'>" .
            $data72["namapelanggaran"] .
            "</option>";
    }
    $callback72 = ["data_dropdown72" => $html72];
    echo json_encode($callback72);
} elseif (isset($_POST["sikap73"])) {
    $sikap73 = $_POST["sikap73"];
    $sql73 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap73 .
            "'"
    );
    $html73 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data73 = mysqli_fetch_array($sql73)) {
        $html73 .=
            "<option value='" .
            $data73["kodepelanggaran"] .
            "'>" .
            $data73["namapelanggaran"] .
            "</option>";
    }
    $callback73 = ["data_dropdown73" => $html73];
    echo json_encode($callback73);
} elseif (isset($_POST["sikap74"])) {
    $sikap74 = $_POST["sikap74"];
    $sql74 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap74 .
            "'"
    );
    $html74 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data74 = mysqli_fetch_array($sql74)) {
        $html74 .=
            "<option value='" .
            $data74["kodepelanggaran"] .
            "'>" .
            $data74["namapelanggaran"] .
            "</option>";
    }
    $callback74 = ["data_dropdown74" => $html74];
    echo json_encode($callback74);
} elseif (isset($_POST["sikap75"])) {
    $sikap75 = $_POST["sikap75"];
    $sql75 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap75 .
            "'"
    );
    $html75 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data75 = mysqli_fetch_array($sql75)) {
        $html75 .=
            "<option value='" .
            $data75["kodepelanggaran"] .
            "'>" .
            $data75["namapelanggaran"] .
            "</option>";
    }
    $callback75 = ["data_dropdown75" => $html75];
    echo json_encode($callback75);
} elseif (isset($_POST["sikap76"])) {
    $sikap76 = $_POST["sikap76"];
    $sql76 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap76 .
            "'"
    );
    $html76 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data76 = mysqli_fetch_array($sql76)) {
        $html76 .=
            "<option value='" .
            $data76["kodepelanggaran"] .
            "'>" .
            $data76["namapelanggaran"] .
            "</option>";
    }
    $callback76 = ["data_dropdown76" => $html76];
    echo json_encode($callback76);
} elseif (isset($_POST["sikap77"])) {
    $sikap77 = $_POST["sikap77"];
    $sql77 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap77 .
            "'"
    );
    $html77 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data77 = mysqli_fetch_array($sql77)) {
        $html77 .=
            "<option value='" .
            $data77["kodepelanggaran"] .
            "'>" .
            $data77["namapelanggaran"] .
            "</option>";
    }
    $callback77 = ["data_dropdown77" => $html77];
    echo json_encode($callback77);
} elseif (isset($_POST["sikap78"])) {
    $sikap78 = $_POST["sikap78"];
    $sql78 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap78 .
            "'"
    );
    $html78 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data78 = mysqli_fetch_array($sql78)) {
        $html78 .=
            "<option value='" .
            $data78["kodepelanggaran"] .
            "'>" .
            $data78["namapelanggaran"] .
            "</option>";
    }
    $callback78 = ["data_dropdown78" => $html78];
    echo json_encode($callback78);
} elseif (isset($_POST["sikap79"])) {
    $sikap79 = $_POST["sikap79"];
    $sql79 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap79 .
            "'"
    );
    $html79 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data79 = mysqli_fetch_array($sql79)) {
        $html79 .=
            "<option value='" .
            $data79["kodepelanggaran"] .
            "'>" .
            $data79["namapelanggaran"] .
            "</option>";
    }
    $callback79 = ["data_dropdown79" => $html79];
    echo json_encode($callback79);
} elseif (isset($_POST["sikap80"])) {
    $sikap80 = $_POST["sikap80"];
    $sql80 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap80 .
            "'"
    );
    $html80 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data80 = mysqli_fetch_array($sql80)) {
        $html80 .=
            "<option value='" .
            $data80["kodepelanggaran"] .
            "'>" .
            $data80["namapelanggaran"] .
            "</option>";
    }
    $callback80 = ["data_dropdown80" => $html80];
    echo json_encode($callback80);
} elseif (isset($_POST["sikap81"])) {
    $sikap81 = $_POST["sikap81"];
    $sql81 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap81 .
            "'"
    );
    $html81 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data81 = mysqli_fetch_array($sql81)) {
        $html81 .=
            "<option value='" .
            $data81["kodepelanggaran"] .
            "'>" .
            $data81["namapelanggaran"] .
            "</option>";
    }
    $callback81 = ["data_dropdown81" => $html81];
    echo json_encode($callback81);
} elseif (isset($_POST["sikap82"])) {
    $sikap82 = $_POST["sikap82"];
    $sql82 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap82 .
            "'"
    );
    $html82 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data82 = mysqli_fetch_array($sql82)) {
        $html82 .=
            "<option value='" .
            $data82["kodepelanggaran"] .
            "'>" .
            $data82["namapelanggaran"] .
            "</option>";
    }
    $callback82 = ["data_dropdown82" => $html82];
    echo json_encode($callback82);
} elseif (isset($_POST["sikap83"])) {
    $sikap83 = $_POST["sikap83"];
    $sql83 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap83 .
            "'"
    );
    $html83 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data83 = mysqli_fetch_array($sql83)) {
        $html83 .=
            "<option value='" .
            $data83["kodepelanggaran"] .
            "'>" .
            $data83["namapelanggaran"] .
            "</option>";
    }
    $callback83 = ["data_dropdown83" => $html83];
    echo json_encode($callback83);
} elseif (isset($_POST["sikap84"])) {
    $sikap84 = $_POST["sikap84"];
    $sql84 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap84 .
            "'"
    );
    $html84 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data84 = mysqli_fetch_array($sql84)) {
        $html84 .=
            "<option value='" .
            $data84["kodepelanggaran"] .
            "'>" .
            $data84["namapelanggaran"] .
            "</option>";
    }
    $callback84 = ["data_dropdown84" => $html84];
    echo json_encode($callback84);
} elseif (isset($_POST["sikap85"])) {
    $sikap85 = $_POST["sikap85"];
    $sql85 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap85 .
            "'"
    );
    $html85 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data85 = mysqli_fetch_array($sql85)) {
        $html85 .=
            "<option value='" .
            $data85["kodepelanggaran"] .
            "'>" .
            $data85["namapelanggaran"] .
            "</option>";
    }
    $callback85 = ["data_dropdown85" => $html85];
    echo json_encode($callback85);
} elseif (isset($_POST["sikap86"])) {
    $sikap86 = $_POST["sikap86"];
    $sql86 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap86 .
            "'"
    );
    $html86 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data86 = mysqli_fetch_array($sql86)) {
        $html86 .=
            "<option value='" .
            $data86["kodepelanggaran"] .
            "'>" .
            $data86["namapelanggaran"] .
            "</option>";
    }
    $callback86 = ["data_dropdown86" => $html86];
    echo json_encode($callback86);
} elseif (isset($_POST["sikap87"])) {
    $sikap87 = $_POST["sikap87"];
    $sql87 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap87 .
            "'"
    );
    $html87 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data87 = mysqli_fetch_array($sql87)) {
        $html87 .=
            "<option value='" .
            $data87["kodepelanggaran"] .
            "'>" .
            $data87["namapelanggaran"] .
            "</option>";
    }
    $callback87 = ["data_dropdown87" => $html87];
    echo json_encode($callback87);
} elseif (isset($_POST["sikap88"])) {
    $sikap88 = $_POST["sikap88"];
    $sql88 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap88 .
            "'"
    );
    $html88 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data88 = mysqli_fetch_array($sql88)) {
        $html88 .=
            "<option value='" .
            $data88["kodepelanggaran"] .
            "'>" .
            $data88["namapelanggaran"] .
            "</option>";
    }
    $callback88 = ["data_dropdown88" => $html88];
    echo json_encode($callback88);
} elseif (isset($_POST["sikap89"])) {
    $sikap89 = $_POST["sikap89"];
    $sql89 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap89 .
            "'"
    );
    $html89 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data89 = mysqli_fetch_array($sql89)) {
        $html89 .=
            "<option value='" .
            $data89["kodepelanggaran"] .
            "'>" .
            $data89["namapelanggaran"] .
            "</option>";
    }
    $callback89 = ["data_dropdown89" => $html89];
    echo json_encode($callback89);
} elseif (isset($_POST["sikap90"])) {
    $sikap90 = $_POST["sikap90"];
    $sql90 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap90 .
            "'"
    );
    $html90 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data90 = mysqli_fetch_array($sql90)) {
        $html90 .=
            "<option value='" .
            $data90["kodepelanggaran"] .
            "'>" .
            $data90["namapelanggaran"] .
            "</option>";
    }
    $callback90 = ["data_dropdown90" => $html90];
    echo json_encode($callback90);
} elseif (isset($_POST["sikap91"])) {
    $sikap91 = $_POST["sikap91"];
    $sql91 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap91 .
            "'"
    );
    $html91 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data91 = mysqli_fetch_array($sql91)) {
        $html91 .=
            "<option value='" .
            $data91["kodepelanggaran"] .
            "'>" .
            $data91["namapelanggaran"] .
            "</option>";
    }
    $callback91 = ["data_dropdown91" => $html91];
    echo json_encode($callback91);
} elseif (isset($_POST["sikap92"])) {
    $sikap92 = $_POST["sikap92"];
    $sql92 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap92 .
            "'"
    );
    $html92 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data92 = mysqli_fetch_array($sql92)) {
        $html92 .=
            "<option value='" .
            $data92["kodepelanggaran"] .
            "'>" .
            $data92["namapelanggaran"] .
            "</option>";
    }
    $callback92 = ["data_dropdown92" => $html92];
    echo json_encode($callback92);
} elseif (isset($_POST["sikap93"])) {
    $sikap93 = $_POST["sikap93"];
    $sql93 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap93 .
            "'"
    );
    $html93 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data93 = mysqli_fetch_array($sql93)) {
        $html93 .=
            "<option value='" .
            $data93["kodepelanggaran"] .
            "'>" .
            $data93["namapelanggaran"] .
            "</option>";
    }
    $callback93 = ["data_dropdown93" => $html93];
    echo json_encode($callback93);
} elseif (isset($_POST["sikap94"])) {
    $sikap94 = $_POST["sikap94"];
    $sql94 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap94 .
            "'"
    );
    $html94 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data94 = mysqli_fetch_array($sql94)) {
        $html94 .=
            "<option value='" .
            $data94["kodepelanggaran"] .
            "'>" .
            $data94["namapelanggaran"] .
            "</option>";
    }
    $callback94 = ["data_dropdown94" => $html94];
    echo json_encode($callback94);
} elseif (isset($_POST["sikap95"])) {
    $sikap95 = $_POST["sikap95"];
    $sql95 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap95 .
            "'"
    );
    $html95 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data95 = mysqli_fetch_array($sql95)) {
        $html95 .=
            "<option value='" .
            $data95["kodepelanggaran"] .
            "'>" .
            $data95["namapelanggaran"] .
            "</option>";
    }
    $callback95 = ["data_dropdown95" => $html95];
    echo json_encode($callback95);
} elseif (isset($_POST["sikap96"])) {
    $sikap96 = $_POST["sikap96"];
    $sql96 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap96 .
            "'"
    );
    $html96 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data96 = mysqli_fetch_array($sql96)) {
        $html96 .=
            "<option value='" .
            $data96["kodepelanggaran"] .
            "'>" .
            $data96["namapelanggaran"] .
            "</option>";
    }
    $callback96 = ["data_dropdown96" => $html96];
    echo json_encode($callback96);
} elseif (isset($_POST["sikap97"])) {
    $sikap97 = $_POST["sikap97"];
    $sql97 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap97 .
            "'"
    );
    $html97 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data97 = mysqli_fetch_array($sql97)) {
        $html97 .=
            "<option value='" .
            $data97["kodepelanggaran"] .
            "'>" .
            $data97["namapelanggaran"] .
            "</option>";
    }
    $callback97 = ["data_dropdown97" => $html97];
    echo json_encode($callback97);
} elseif (isset($_POST["sikap98"])) {
    $sikap98 = $_POST["sikap98"];
    $sql98 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap98 .
            "'"
    );
    $html98 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data98 = mysqli_fetch_array($sql98)) {
        $html98 .=
            "<option value='" .
            $data98["kodepelanggaran"] .
            "'>" .
            $data98["namapelanggaran"] .
            "</option>";
    }
    $callback98 = ["data_dropdown98" => $html98];
    echo json_encode($callback98);
} elseif (isset($_POST["sikap99"])) {
    $sikap99 = $_POST["sikap99"];
    $sql99 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap99 .
            "'"
    );
    $html99 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data99 = mysqli_fetch_array($sql99)) {
        $html99 .=
            "<option value='" .
            $data99["kodepelanggaran"] .
            "'>" .
            $data99["namapelanggaran"] .
            "</option>";
    }
    $callback99 = ["data_dropdown99" => $html99];
    echo json_encode($callback99);
} elseif (isset($_POST["sikap100"])) {
    $sikap100 = $_POST["sikap100"];
    $sql100 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap100 .
            "'"
    );
    $html100 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data100 = mysqli_fetch_array($sql100)) {
        $html100 .=
            "<option value='" .
            $data100["kodepelanggaran"] .
            "'>" .
            $data100["namapelanggaran"] .
            "</option>";
    }
    $callback100 = ["data_dropdown100" => $html100];
    echo json_encode($callback100);
} elseif (isset($_POST["sikap101"])) {
    $sikap101 = $_POST["sikap101"];
    $sql101 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap101 .
            "'"
    );
    $html101 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data101 = mysqli_fetch_array($sql101)) {
        $html101 .=
            "<option value='" .
            $data101["kodepelanggaran"] .
            "'>" .
            $data101["namapelanggaran"] .
            "</option>";
    }
    $callback101 = ["data_dropdown101" => $html101];
    echo json_encode($callback101);
} elseif (isset($_POST["sikap102"])) {
    $sikap102 = $_POST["sikap102"];
    $sql102 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap102 .
            "'"
    );
    $html102 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data102 = mysqli_fetch_array($sql102)) {
        $html102 .=
            "<option value='" .
            $data102["kodepelanggaran"] .
            "'>" .
            $data102["namapelanggaran"] .
            "</option>";
    }
    $callback102 = ["data_dropdown102" => $html102];
    echo json_encode($callback102);
} elseif (isset($_POST["sikap103"])) {
    $sikap103 = $_POST["sikap103"];
    $sql103 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap103 .
            "'"
    );
    $html103 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data103 = mysqli_fetch_array($sql103)) {
        $html103 .=
            "<option value='" .
            $data103["kodepelanggaran"] .
            "'>" .
            $data103["namapelanggaran"] .
            "</option>";
    }
    $callback103 = ["data_dropdown103" => $html103];
    echo json_encode($callback103);
} elseif (isset($_POST["sikap104"])) {
    $sikap104 = $_POST["sikap104"];
    $sql104 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap104 .
            "'"
    );
    $html104 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data104 = mysqli_fetch_array($sql104)) {
        $html104 .=
            "<option value='" .
            $data104["kodepelanggaran"] .
            "'>" .
            $data104["namapelanggaran"] .
            "</option>";
    }
    $callback104 = ["data_dropdown104" => $html104];
    echo json_encode($callback104);
} elseif (isset($_POST["sikap105"])) {
    $sikap105 = $_POST["sikap105"];
    $sql105 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap105 .
            "'"
    );
    $html105 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data105 = mysqli_fetch_array($sql105)) {
        $html105 .=
            "<option value='" .
            $data105["kodepelanggaran"] .
            "'>" .
            $data105["namapelanggaran"] .
            "</option>";
    }
    $callback105 = ["data_dropdown105" => $html105];
    echo json_encode($callback105);
} elseif (isset($_POST["sikap106"])) {
    $sikap106 = $_POST["sikap106"];
    $sql106 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap106 .
            "'"
    );
    $html106 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data106 = mysqli_fetch_array($sql106)) {
        $html106 .=
            "<option value='" .
            $data106["kodepelanggaran"] .
            "'>" .
            $data106["namapelanggaran"] .
            "</option>";
    }
    $callback106 = ["data_dropdown106" => $html106];
    echo json_encode($callback106);
} elseif (isset($_POST["sikap107"])) {
    $sikap107 = $_POST["sikap107"];
    $sql107 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap107 .
            "'"
    );
    $html107 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data107 = mysqli_fetch_array($sql107)) {
        $html107 .=
            "<option value='" .
            $data107["kodepelanggaran"] .
            "'>" .
            $data107["namapelanggaran"] .
            "</option>";
    }
    $callback107 = ["data_dropdown107" => $html107];
    echo json_encode($callback107);
} elseif (isset($_POST["sikap108"])) {
    $sikap108 = $_POST["sikap108"];
    $sql108 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap108 .
            "'"
    );
    $html108 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data108 = mysqli_fetch_array($sql108)) {
        $html108 .=
            "<option value='" .
            $data108["kodepelanggaran"] .
            "'>" .
            $data108["namapelanggaran"] .
            "</option>";
    }
    $callback108 = ["data_dropdown108" => $html108];
    echo json_encode($callback108);
} elseif (isset($_POST["sikap109"])) {
    $sikap109 = $_POST["sikap109"];
    $sql109 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap109 .
            "'"
    );
    $html109 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data109 = mysqli_fetch_array($sql109)) {
        $html109 .=
            "<option value='" .
            $data109["kodepelanggaran"] .
            "'>" .
            $data109["namapelanggaran"] .
            "</option>";
    }
    $callback109 = ["data_dropdown109" => $html109];
    echo json_encode($callback109);
} elseif (isset($_POST["sikap110"])) {
    $sikap110 = $_POST["sikap110"];
    $sql110 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap110 .
            "'"
    );
    $html110 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data110 = mysqli_fetch_array($sql110)) {
        $html110 .=
            "<option value='" .
            $data110["kodepelanggaran"] .
            "'>" .
            $data110["namapelanggaran"] .
            "</option>";
    }
    $callback110 = ["data_dropdown110" => $html110];
    echo json_encode($callback110);
} elseif (isset($_POST["sikap111"])) {
    $sikap111 = $_POST["sikap111"];
    $sql111 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap111 .
            "'"
    );
    $html111 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data111 = mysqli_fetch_array($sql111)) {
        $html111 .=
            "<option value='" .
            $data111["kodepelanggaran"] .
            "'>" .
            $data111["namapelanggaran"] .
            "</option>";
    }
    $callback111 = ["data_dropdown111" => $html111];
    echo json_encode($callback111);
} elseif (isset($_POST["sikap112"])) {
    $sikap112 = $_POST["sikap112"];
    $sql112 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap112 .
            "'"
    );
    $html112 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data112 = mysqli_fetch_array($sql112)) {
        $html112 .=
            "<option value='" .
            $data112["kodepelanggaran"] .
            "'>" .
            $data112["namapelanggaran"] .
            "</option>";
    }
    $callback112 = ["data_dropdown112" => $html112];
    echo json_encode($callback112);
} elseif (isset($_POST["sikap113"])) {
    $sikap113 = $_POST["sikap113"];
    $sql113 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap113 .
            "'"
    );
    $html113 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data113 = mysqli_fetch_array($sql113)) {
        $html113 .=
            "<option value='" .
            $data113["kodepelanggaran"] .
            "'>" .
            $data113["namapelanggaran"] .
            "</option>";
    }
    $callback113 = ["data_dropdown113" => $html113];
    echo json_encode($callback113);
} elseif (isset($_POST["sikap114"])) {
    $sikap114 = $_POST["sikap114"];
    $sql114 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap114 .
            "'"
    );
    $html114 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data114 = mysqli_fetch_array($sql114)) {
        $html114 .=
            "<option value='" .
            $data114["kodepelanggaran"] .
            "'>" .
            $data114["namapelanggaran"] .
            "</option>";
    }
    $callback114 = ["data_dropdown114" => $html114];
    echo json_encode($callback114);
} elseif (isset($_POST["sikap115"])) {
    $sikap115 = $_POST["sikap115"];
    $sql115 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap115 .
            "'"
    );
    $html115 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data115 = mysqli_fetch_array($sql115)) {
        $html115 .=
            "<option value='" .
            $data115["kodepelanggaran"] .
            "'>" .
            $data115["namapelanggaran"] .
            "</option>";
    }
    $callback115 = ["data_dropdown115" => $html115];
    echo json_encode($callback115);
} elseif (isset($_POST["sikap116"])) {
    $sikap116 = $_POST["sikap116"];
    $sql116 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap116 .
            "'"
    );
    $html116 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data116 = mysqli_fetch_array($sql116)) {
        $html116 .=
            "<option value='" .
            $data116["kodepelanggaran"] .
            "'>" .
            $data116["namapelanggaran"] .
            "</option>";
    }
    $callback116 = ["data_dropdown116" => $html116];
    echo json_encode($callback116);
} elseif (isset($_POST["sikap117"])) {
    $sikap117 = $_POST["sikap117"];
    $sql117 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap117 .
            "'"
    );
    $html117 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data117 = mysqli_fetch_array($sql117)) {
        $html117 .=
            "<option value='" .
            $data117["kodepelanggaran"] .
            "'>" .
            $data117["namapelanggaran"] .
            "</option>";
    }
    $callback117 = ["data_dropdown117" => $html117];
    echo json_encode($callback117);
} elseif (isset($_POST["sikap118"])) {
    $sikap118 = $_POST["sikap118"];
    $sql118 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap118 .
            "'"
    );
    $html118 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data118 = mysqli_fetch_array($sql118)) {
        $html118 .=
            "<option value='" .
            $data118["kodepelanggaran"] .
            "'>" .
            $data118["namapelanggaran"] .
            "</option>";
    }
    $callback118 = ["data_dropdown118" => $html118];
    echo json_encode($callback118);
} elseif (isset($_POST["sikap119"])) {
    $sikap119 = $_POST["sikap119"];
    $sql119 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap119 .
            "'"
    );
    $html119 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data119 = mysqli_fetch_array($sql119)) {
        $html119 .=
            "<option value='" .
            $data119["kodepelanggaran"] .
            "'>" .
            $data119["namapelanggaran"] .
            "</option>";
    }
    $callback119 = ["data_dropdown119" => $html119];
    echo json_encode($callback119);
} elseif (isset($_POST["sikap120"])) {
    $sikap120 = $_POST["sikap120"];
    $sql120 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap120 .
            "'"
    );
    $html120 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data120 = mysqli_fetch_array($sql120)) {
        $html120 .=
            "<option value='" .
            $data120["kodepelanggaran"] .
            "'>" .
            $data120["namapelanggaran"] .
            "</option>";
    }
    $callback120 = ["data_dropdown120" => $html120];
    echo json_encode($callback120);
} elseif (isset($_POST["sikap121"])) {
    $sikap121 = $_POST["sikap121"];
    $sql121 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap121 .
            "'"
    );
    $html121 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data121 = mysqli_fetch_array($sql121)) {
        $html121 .=
            "<option value='" .
            $data121["kodepelanggaran"] .
            "'>" .
            $data121["namapelanggaran"] .
            "</option>";
    }
    $callback121 = ["data_dropdown121" => $html121];
    echo json_encode($callback121);
} elseif (isset($_POST["sikap122"])) {
    $sikap122 = $_POST["sikap122"];
    $sql122 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap122 .
            "'"
    );
    $html122 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data122 = mysqli_fetch_array($sql122)) {
        $html122 .=
            "<option value='" .
            $data122["kodepelanggaran"] .
            "'>" .
            $data122["namapelanggaran"] .
            "</option>";
    }
    $callback122 = ["data_dropdown122" => $html122];
    echo json_encode($callback122);
} elseif (isset($_POST["sikap123"])) {
    $sikap123 = $_POST["sikap123"];
    $sql123 = mysqli_query(
        $connect,
        "SELECT * FROM tb_pelanggaran_buku_merah WHERE jenispelanggaran='" .
            $sikap123 .
            "'"
    );
    $html123 = "<option value='0'>-- Pilih Jenis Pelanggaran --</option>";
    while ($data123 = mysqli_fetch_array($sql123)) {
        $html123 .=
            "<option value='" .
            $data123["kodepelanggaran"] .
            "'>" .
            $data123["namapelanggaran"] .
            "</option>";
    }
    $callback123 = ["data_dropdown123" => $html123];
    echo json_encode($callback123);
}
?>
