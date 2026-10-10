<?php
					function tgl_indo($tanggal){
					$bulan = array (
						1 =>   'Januari',
						'Februari',
						'Maret',
						'April',
						'Mei',
						'Juni',
						'Juli',
						'Agustus',
						'September',
						'Oktober',
						'November',
						'Desember'
					);
					$pecahkan = explode('-', $tanggal);	 
					return $pecahkan[2] . ' ' . $bulan[ (int)@$pecahkan[1] ] . ' ' . $pecahkan[0];
					}
					function hari_ini(){
					$hari = date ("D");
					switch($hari){
						case 'Sun':
							$hari_ini = "Minggu";
						break;
				 
						case 'Mon':			
							$hari_ini = "Senin";
						break;
				 
						case 'Tue':
							$hari_ini = "Selasa";
						break;
				 
						case 'Wed':
							$hari_ini = "Rabu";
						break;
				 
						case 'Thu':
							$hari_ini = "Kamis";
						break;
				 
						case 'Fri':
							$hari_ini = "Jumat";
						break;
				 
						case 'Sat':
							$hari_ini = "Sabtu";
						break;
						
						default:
							$hari_ini = "Tidak di ketahui";		
						break;
					}
					return $hari_ini;
}

				$bulan_indo = array(
                '01' => 'Januari',
                '02' => 'Februari',
                '03' => 'Maret',
                '04' => 'April',
                '05' => 'Mei',
                '06' => 'Juni',
                '07' => 'Juli',
                '08' => 'Agustus',
                '09' => 'September',
                '10' => 'Oktober',
                '11' => 'November',
                '12' => 'Desember',
       			 );
				 $bulan_indo_short = array(
                '01' => 'Jan',
                '02' => 'Feb',
                '03' => 'Mar',
                '04' => 'Apr',
                '05' => 'Mei',
                '06' => 'Jun',
                '07' => 'Jul',
                '08' => 'Agu',
                '09' => 'Sep',
                '10' => 'Okt',
                '11' => 'Nov',
                '12' => 'Des',
       			 );
?>