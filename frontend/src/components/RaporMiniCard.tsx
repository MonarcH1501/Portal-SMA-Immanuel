import React from 'react';
import type { RaporMiniClass, RaporMiniStudent } from '../types/gradebook';

interface RaporMiniCardProps {
  classInfo: RaporMiniClass;
  student: RaporMiniStudent;
}

export const RaporMiniCard: React.FC<RaporMiniCardProps> = ({
  classInfo,
  student,
}) => {
  const isSeniorGrade = classInfo.level === 'XI' || classInfo.level === 'XII';

  const getSub = (code: string) => {
    return student.subject_scores[code] || {
      kkm: 70,
      tp: ['-', '-', '-', '-', '-', '-', '-'],
      rerata: '-',
      is_post_block: false,
    };
  };

  const pak = getSub('PAK');
  const pkn = getSub('PKN');
  const bind = getSub('BIND');
  const mat = getSub('MAT');
  const sbk = getSub('SBK');
  const pjok = getSub('PJOK');
  const inf = getSub('INF');
  const fis = getSub('FIS');
  const kim = getSub('KIM');
  const bio = getSub('BIO');
  const sej = getSub('SEJ');
  const geo = getSub('GEO');
  const sos = getSub('SOS');
  const eko = getSub('EKO');
  const bing = getSub('BING');
  const bmand = getSub('BMAND');

  const kelompokA = student.kelompok_a && student.kelompok_a.length > 0
    ? student.kelompok_a
    : [
        { code: 'PAK', name: 'Pendidikan Agama dan Budi Pekerti', ...getSub('PAK') },
        { code: 'PKN', name: 'Pendidikan Pancasila', ...getSub('PKN') },
        { code: 'BIND', name: 'Bahasa Indonesia', ...getSub('BIND') },
        { code: 'MAT', name: 'Matematika', ...getSub('MAT') },
        { code: 'SEJ', name: 'Sejarah Indonesia', ...getSub('SEJ') },
        { code: 'BING', name: 'Bahasa Inggris', ...getSub('BING') },
        { code: 'SBK', name: 'Seni Budaya', ...getSub('SBK') },
        { code: 'PJOK', name: 'Penjasorkes', ...getSub('PJOK') },
      ];

  const kelompokB = student.kelompok_b || [];

  const renderTpCells = (tp: (number | string)[]) => {
    return Array.from({ length: 7 }).map((_, i) => (
      <td
        key={i}
        className="border border-slate-900 px-1 py-1 text-center font-mono text-[11px]"
      >
        {tp[i] !== undefined && tp[i] !== null && tp[i] !== '' ? tp[i] : '-'}
      </td>
    ));
  };

  const fmtAtt = (val?: number) => (isSeniorGrade && (!val || val === 0) ? '-' : (val ?? 0));

  return (
    <div className="rapor-paper bg-white text-slate-950 font-sans max-w-[210mm] w-full mx-auto p-8 sm:p-10 border border-slate-300 shadow-md rounded-xs print:shadow-none print:border-none print:p-0 print:m-0 print:max-w-none print:w-full page-break">
      {/* 1. Header Title */}
      <div className="text-center font-bold tracking-tight mb-4">
        <h1 className="text-sm sm:text-base uppercase">
          {isSeniorGrade
            ? `LAPORAN NILAI KOMPETENSI DASAR TENGAH SEMESTER ${classInfo.semester}`
            : `LAPORAN HASIL BELAJAR PESERTA DIDIK TENGAH SEMESTER ${classInfo.semester}`}
        </h1>
        <h2 className="text-sm sm:text-base uppercase mt-0.5">
          TAHUN PELAJARAN {classInfo.academic_year}
        </h2>
      </div>

      {/* 2. Student Identity (2-Column Grid) */}
      <div className="grid grid-cols-2 gap-x-6 text-[12px] leading-relaxed mb-4 border-b border-slate-300 pb-3">
        <div className="space-y-0.5">
          <div className="flex">
            <span className="w-36 text-slate-700">Nama Peserta Didik</span>
            <span className="font-bold text-slate-950">: {student.full_name}</span>
          </div>
          <div className="flex">
            <span className="w-36 text-slate-700">Nomor Induk</span>
            <span className="font-medium text-slate-900 font-mono">: {student.nis}</span>
          </div>
          <div className="flex">
            <span className="w-36 text-slate-700">Nama Sekolah</span>
            <span className="font-medium text-slate-900">: {classInfo.school_name}</span>
          </div>
        </div>

        <div className="space-y-0.5">
          <div className="flex">
            <span className="w-32 text-slate-700">{isSeniorGrade ? 'Kelas / Semester' : 'Kelas'}</span>
            <span className="font-bold text-slate-950">: {classInfo.name}</span>
          </div>
          <div className="flex">
            <span className="w-32 text-slate-700">Tahun Pelajaran</span>
            <span className="font-medium text-slate-900">: {classInfo.academic_year}</span>
          </div>
          {!isSeniorGrade && (
            <div className="flex">
              <span className="w-32 text-slate-700">Kurikulum</span>
              <span className="font-medium text-slate-900">: {classInfo.curriculum}</span>
            </div>
          )}
        </div>
      </div>

      {/* 3. Table 1: Nilai Hasil Belajar */}
      <div className="overflow-x-auto mb-4">
        <table className="w-full border-collapse border border-slate-900 text-xs">
          <thead>
            <tr className="bg-slate-100 text-center font-bold">
              <th rowSpan={2} className="border border-slate-900 px-1 py-1 w-8">
                No
              </th>
              <th rowSpan={2} className="border border-slate-900 px-2 py-1 text-left min-w-[190px]">
                Komponen
              </th>
              <th rowSpan={2} className="border border-slate-900 px-1 py-1 w-10">
                KKM
              </th>
              <th colSpan={7} className="border border-slate-900 px-1 py-0.5">
                Nilai Hasil Belajar
              </th>
              <th rowSpan={2} className="border border-slate-900 px-1.5 py-1 w-12">
                Rerata
              </th>
            </tr>
            <tr className="bg-slate-50 text-center font-bold text-[11px]">
              <th className="border border-slate-900 w-8 py-0.5">TP1</th>
              <th className="border border-slate-900 w-8 py-0.5">TP2</th>
              <th className="border border-slate-900 w-8 py-0.5">TP3</th>
              <th className="border border-slate-900 w-8 py-0.5">TP4</th>
              <th className="border border-slate-900 w-8 py-0.5">TP5</th>
              <th className="border border-slate-900 w-8 py-0.5">TP6</th>
              <th className="border border-slate-900 w-8 py-0.5">TP7</th>
            </tr>
          </thead>
          <tbody>
            {isSeniorGrade ? (
              <>
                {/* Kelompok A Header */}
                <tr className="bg-slate-50 font-bold">
                  <td className="border border-slate-900 text-center font-mono">A</td>
                  <td colSpan={9} className="border border-slate-900 px-2 py-0.5">
                    Kelompok A (Wajib)
                  </td>
                  <td className="border border-slate-900 text-center"></td>
                </tr>
                {/* 8 Wajib Rows */}
                {kelompokA.map((sub, idx) => (
                  <tr key={sub.code || idx}>
                    <td className="border border-slate-900 text-center font-mono">{idx + 1}</td>
                    <td className="border border-slate-900 px-2 py-0.5 font-medium">{sub.name}</td>
                    <td className="border border-slate-900 text-center font-mono">{sub.kkm}</td>
                    {renderTpCells(sub.tp)}
                    <td className="border border-slate-900 text-center font-bold font-mono">{sub.rerata}</td>
                  </tr>
                ))}

                {/* Kelompok B Header */}
                <tr className="bg-slate-50 font-bold">
                  <td className="border border-slate-900 text-center font-mono">B</td>
                  <td colSpan={9} className="border border-slate-900 px-2 py-0.5">
                    Peminatan (Pilihan)
                  </td>
                  <td className="border border-slate-900 text-center"></td>
                </tr>
                {/* 4 Pilihan Rows */}
                {kelompokB.map((sub, idx) => (
                  <tr key={sub.code || idx}>
                    <td className="border border-slate-900 text-center font-mono">{idx + 9}</td>
                    <td className="border border-slate-900 px-2 py-0.5 font-medium">{sub.name}</td>
                    <td className="border border-slate-900 text-center font-mono">{sub.kkm}</td>
                    {renderTpCells(sub.tp)}
                    <td className="border border-slate-900 text-center font-bold font-mono">{sub.rerata}</td>
                  </tr>
                ))}
              </>
            ) : (
              <>
                {/* Grade 10 Rows */}
                {/* 1. Agama */}
                <tr>
                  <td className="border border-slate-900 text-center font-mono">1</td>
                  <td className="border border-slate-900 px-2 py-0.5 font-medium">Pendidikan Agama dan Budi Pekerti</td>
                  <td className="border border-slate-900 text-center font-mono">{pak.kkm}</td>
                  {renderTpCells(pak.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{pak.rerata}</td>
                </tr>

                {/* 2. Pancasila */}
                <tr>
                  <td className="border border-slate-900 text-center font-mono">2</td>
                  <td className="border border-slate-900 px-2 py-0.5 font-medium">Pendidikan Pancasila *)</td>
                  <td className="border border-slate-900 text-center font-mono">{pkn.kkm}</td>
                  {renderTpCells(pkn.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{pkn.rerata}</td>
                </tr>

                {/* 3. B. Indonesia */}
                <tr>
                  <td className="border border-slate-900 text-center font-mono">3</td>
                  <td className="border border-slate-900 px-2 py-0.5 font-medium">Bahasa Indonesia</td>
                  <td className="border border-slate-900 text-center font-mono">{bind.kkm}</td>
                  {renderTpCells(bind.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{bind.rerata}</td>
                </tr>

                {/* 4. Matematika */}
                <tr>
                  <td className="border border-slate-900 text-center font-mono">4</td>
                  <td className="border border-slate-900 px-2 py-0.5 font-medium">Matematika</td>
                  <td className="border border-slate-900 text-center font-mono">{mat.kkm}</td>
                  {renderTpCells(mat.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{mat.rerata}</td>
                </tr>

                {/* 5. Seni Budaya */}
                <tr>
                  <td className="border border-slate-900 text-center font-mono">5</td>
                  <td className="border border-slate-900 px-2 py-0.5 font-medium">Seni Budaya dan Keterampilan *)</td>
                  <td className="border border-slate-900 text-center font-mono">{sbk.kkm}</td>
                  {renderTpCells(sbk.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{sbk.rerata}</td>
                </tr>

                {/* 6. Penjasorkes */}
                <tr>
                  <td className="border border-slate-900 text-center font-mono">6</td>
                  <td className="border border-slate-900 px-2 py-0.5 font-medium">Penjasorkes</td>
                  <td className="border border-slate-900 text-center font-mono">{pjok.kkm}</td>
                  {renderTpCells(pjok.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{pjok.rerata}</td>
                </tr>

                {/* 7. Informatika */}
                <tr>
                  <td className="border border-slate-900 text-center font-mono">7</td>
                  <td className="border border-slate-900 px-2 py-0.5 font-medium">Informatika</td>
                  <td className="border border-slate-900 text-center font-mono">{inf.kkm}</td>
                  {renderTpCells(inf.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{inf.rerata}</td>
                </tr>

                {/* 8. IPA Parent Row */}
                <tr className="bg-slate-50 font-bold">
                  <td className="border border-slate-900 text-center font-mono">8</td>
                  <td className="border border-slate-900 px-2 py-0.5">Ilmu Pengetahuan Alam (IPA)</td>
                  <td className="border border-slate-900 text-center"></td>
                  <td colSpan={7} className="border border-slate-900"></td>
                  <td className="border border-slate-900 text-center font-black font-mono">{student.ipa_rerata}</td>
                </tr>
                {/* Fisika */}
                <tr>
                  <td className="border border-slate-900 text-center"></td>
                  <td className="border border-slate-900 px-5 py-0.5 text-slate-800">Fisika</td>
                  <td className="border border-slate-900 text-center font-mono">{fis.kkm}</td>
                  {renderTpCells(fis.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{fis.rerata}</td>
                </tr>
                {/* Kimia */}
                <tr>
                  <td className="border border-slate-900 text-center"></td>
                  <td className="border border-slate-900 px-5 py-0.5 text-slate-800">Kimia</td>
                  <td className="border border-slate-900 text-center font-mono">{kim.kkm}</td>
                  {renderTpCells(kim.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{kim.rerata}</td>
                </tr>
                {/* Biologi */}
                <tr>
                  <td className="border border-slate-900 text-center"></td>
                  <td className="border border-slate-900 px-5 py-0.5 text-slate-800">Biologi</td>
                  <td className="border border-slate-900 text-center font-mono">{bio.kkm}</td>
                  {renderTpCells(bio.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{bio.rerata}</td>
                </tr>

                {/* 9. IPS Parent Row */}
                <tr className="bg-slate-50 font-bold">
                  <td className="border border-slate-900 text-center font-mono">9</td>
                  <td className="border border-slate-900 px-2 py-0.5">Ilmu Pengetahuan Sosial (IPS)</td>
                  <td className="border border-slate-900 text-center"></td>
                  <td colSpan={7} className="border border-slate-900"></td>
                  <td className="border border-slate-900 text-center font-black font-mono">{student.ips_rerata}</td>
                </tr>
                {/* Sejarah */}
                <tr>
                  <td className="border border-slate-900 text-center"></td>
                  <td className="border border-slate-900 px-5 py-0.5 text-slate-800">Sejarah</td>
                  <td className="border border-slate-900 text-center font-mono">{sej.kkm}</td>
                  {renderTpCells(sej.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{sej.rerata}</td>
                </tr>
                {/* Geografi */}
                <tr>
                  <td className="border border-slate-900 text-center"></td>
                  <td className="border border-slate-900 px-5 py-0.5 text-slate-800">Geografi</td>
                  <td className="border border-slate-900 text-center font-mono">{geo.kkm}</td>
                  {renderTpCells(geo.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{geo.rerata}</td>
                </tr>
                {/* Sosiologi */}
                <tr>
                  <td className="border border-slate-900 text-center"></td>
                  <td className="border border-slate-900 px-5 py-0.5 text-slate-800">Sosiologi</td>
                  <td className="border border-slate-900 text-center font-mono">{sos.kkm}</td>
                  {renderTpCells(sos.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{sos.rerata}</td>
                </tr>
                {/* Ekonomi */}
                <tr>
                  <td className="border border-slate-900 text-center"></td>
                  <td className="border border-slate-900 px-5 py-0.5 text-slate-800">Ekonomi</td>
                  <td className="border border-slate-900 text-center font-mono">{eko.kkm}</td>
                  {renderTpCells(eko.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{eko.rerata}</td>
                </tr>

                {/* 10. B. Inggris */}
                <tr>
                  <td className="border border-slate-900 text-center font-mono">10</td>
                  <td className="border border-slate-900 px-2 py-0.5 font-medium">Bahasa Inggris</td>
                  <td className="border border-slate-900 text-center font-mono">{bing.kkm}</td>
                  {renderTpCells(bing.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{bing.rerata}</td>
                </tr>

                {/* 11. B. Mandarin */}
                <tr>
                  <td className="border border-slate-900 text-center font-mono">11</td>
                  <td className="border border-slate-900 px-2 py-0.5 font-medium">Bahasa Mandarin</td>
                  <td className="border border-slate-900 text-center font-mono">{bmand.kkm}</td>
                  {renderTpCells(bmand.tp)}
                  <td className="border border-slate-900 text-center font-bold font-mono">{bmand.rerata}</td>
                </tr>
              </>
            )}
          </tbody>
        </table>
      </div>

      {/* 4. Table 2: Ketidakhadiran */}
      <div className="mb-4">
        <h3 className="font-bold text-xs mb-1">Ketidakhadiran</h3>
        <table className="w-56 border-collapse border border-slate-900 text-xs">
          <thead>
            <tr className="bg-slate-100 font-bold text-center">
              <th className="border border-slate-900 px-1 py-0.5 w-8">No.</th>
              <th className="border border-slate-900 px-2 py-0.5 text-left">Alasan Ketidakhadiran</th>
              <th className="border border-slate-900 px-1 py-0.5 w-16">Keterangan</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-slate-900 text-center font-mono">1</td>
              <td className="border border-slate-900 px-2 py-0.5">Sakit</td>
              <td className="border border-slate-900 text-center font-mono font-semibold">
                {fmtAtt(student.attendance?.sakit)}
              </td>
            </tr>
            <tr>
              <td className="border border-slate-900 text-center font-mono">2</td>
              <td className="border border-slate-900 px-2 py-0.5">Izin</td>
              <td className="border border-slate-900 text-center font-mono font-semibold">
                {fmtAtt(student.attendance?.izin)}
              </td>
            </tr>
            <tr>
              <td className="border border-slate-900 text-center font-mono">3</td>
              <td className="border border-slate-900 px-2 py-0.5">Tanpa Keterangan</td>
              <td className="border border-slate-900 text-center font-mono font-semibold">
                {fmtAtt(student.attendance?.alpa)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 5. Catatan Footnote */}
      {!isSeniorGrade && (
        <div className="text-[10px] text-slate-700 italic leading-relaxed mb-6">
          *) Mata pelajaran yang akan diberikan setelah Ulangan Blok, sehingga tidak ada nilai di rapor mini, namun nilai akan tetap ada di rapor besar.
        </div>
      )}

      {/* 6. Signatures */}
      <div className="pt-2 text-xs">
        <div className="flex justify-end mb-2 pr-6">
          <p>{classInfo.city}, {classInfo.date}</p>
        </div>
        <div className="grid grid-cols-2 text-center">
          <div>
            <p className="font-medium">Orang Tua / Wali</p>
            <p className="font-medium">Peserta Didik</p>
            <div className="h-16 flex items-end justify-center">
              <p className="border-b border-dotted border-slate-700 w-44"></p>
            </div>
          </div>
          <div>
            <p className="font-medium">Wali Kelas</p>
            <p className="font-medium invisible">-</p>
            <div className="h-16 flex items-end justify-center">
              <p className="font-bold underline text-slate-950">{classInfo.homeroom_teacher}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
