<?php
$disiplin = 3;
//$jujur = ;
$santun = 3;
$peduli = 3;
$tanggungjawab = 3;
$responsif = 4;
$proaktif = 4;
$fruit_preferences = ["disiplin" => $disiplin, "santun" => $santun, "peduli" => $peduli, "tanggung&nbsp;jawab" => $tanggungjawab, "responsif" => $responsif, "proaktif" => $proaktif];

//Bagian Predikat
$dataRaw = $fruit_preferences;
echo implode($dataRaw)."<br>";
$countAspek = count(array_keys($dataRaw));
$countCukup = count(array_keys($dataRaw,"2"));
$countBaik = count(array_keys($dataRaw,"3"));
$countSBaik = count(array_keys($dataRaw,"4"));
echo "Jumlah Cukup = ".$countCukup."<br>"."Jumlah Baik = ".$countBaik."<br>"."Jumlah Sangat Baik = ".$countSBaik."<br>"."Total Aspek = ".$countAspek."<br><br>";
if ($countCukup > 3){
$bobotSosial = 2;
$predikatSosial = "Cukup";
} else if ($countSBaik == $countAspek){
$bobotSosial = 4;
$predikatSosial = "Sangat Baik";
} else if ($countCukup == 0 && ($countSBaik >= $countBaik)){
$bobotSosial = 4;
$predikatSosial = "Sangat Baik";	
} else {
$bobotSosial = 3;
$predikatSosial = "Baik";	
}

echo "Predikat  — <br>";
echo $predikatSosial."(".$bobotSosial.")"."<br><br>";
//Bagian Deskripsi
arsort($fruit_preferences);
$sangatbaik = "";
$baik = "";
$cukup = "";
echo "Deskripsi  — <br>";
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
///////////////////////////BAIK///////////////////////////////
else if ($cukup == "")
{
    $sangatbaik = substr($sangatbaik, 0, strlen($sangatbaik) - 2);
    $variable = $sangatbaik;
    $lastSpace = strrpos($variable, ' '); // 19
    $before = substr($variable, 0, $lastSpace); // 'put returns between'
    $after = substr($variable, $lastSpace); // ' paragraphs' (note the leading whitespace)
	$beforekoma = substr($before, 0, strlen($before) - 1);
	if ($before == ""){
	$result1_temp = "Menunjukkan sikap sosial " . $after . " sangat baik;";		
		}else if (str_word_count($beforekoma)==1){
$result1_temp = "Menunjukkan sikap sosial antara lain " . $beforekoma . ' dan ' . $after . " sangat baik;";		
	}else{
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
///////////////////////CUKUP////////////////////////////////
else
{
    $sangatbaik = substr($sangatbaik, 0, strlen($sangatbaik) - 2);
    $variable = $sangatbaik;
    $lastSpace = strrpos($variable, ' '); // 19
    $before = substr($variable, 0, $lastSpace); // 'put returns between'
    $after = substr($variable, $lastSpace); // ' paragraphs' (note the leading whitespace)
	$beforekoma = substr($before, 0, strlen($before) - 1);
	if ($before == ""){
	$result1_temp = "Menunjukkan sikap sosial " . $after . " sangat baik;";		
		}else if (str_word_count($beforekoma)==1){
$result1_temp = "Menunjukkan sikap sosial antara lain " . $beforekoma . ' dan ' . $after . " sangat baik;";		
	}else{
$result1_temp = "Menunjukkan sikap sosial antara lain " . $before . ' dan ' . $after . " sangat baik;";
	}
	$result1 = $result1_temp;
	//-------------END SB-------------------------
    $baik = substr($baik, 0, strlen($baik) - 2);
    $variable = $baik;
    $lastSpace = strrpos($variable, ' '); // 19
    $before = substr($variable, 0, $lastSpace); // 'put returns between'
    $after = substr($variable, $lastSpace); // ' paragraphs' (note the leading whitespace)
    if ($before == "" && $after == ""){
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
echo $result;

