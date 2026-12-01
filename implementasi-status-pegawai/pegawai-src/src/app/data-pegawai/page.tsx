import { neon } from "@neondatabase/serverless";
import Link from "next/link";
import TabelPegawaiClient, { Pegawai, PetaJabatanBUP } from "./TabelPegawaiClient"; // Tambahkan import PangkatGolongan

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function DataPegawaiAdminPage() {
  const sql = neon(process.env.DATABASE_URL!);

  const rows = await sql`
    SELECT
      p.id, p.nama, p.nip, p.tempat_lahir, p.tanggal_lahir,
      COALESCE(j.nama_jabatan, p.jabatan, '-') AS jabatan,
      COALESCE(pg.pangkat_golongan, p.pangkat_golongan, '-') AS pangkat_golongan,
      COALESCE(b.nama_bidang, p.bidang, '-') AS bidang,
      p.tmt_pangkat_terakhir, p.tmt_jabatan_terakhir, p.status_kepegawaian,
      p.created_at, p.sisa_cuti_tahun_lalu, p.cuti_tahun_ini
    FROM data_pegawai p
    LEFT JOIN peta_jabatan j ON j.id = p.jabatan_id
    LEFT JOIN pangkat_golongan pg ON pg.id = p.pangkat_golongan_id
    LEFT JOIN bidang_unit_kerja b ON b.id = p.bidang_unit_kerja_id
    ORDER BY p.nama ASC
  `;
    const rowsJabatan = await sql`
        SELECT id, nama_jabatan, bup FROM peta_jabatan
      `;
// --- MAPPING DATA BUP ---


  const data: Pegawai[] = rows.map((r) => ({
    id: Number(r.id),
    nama: String(r.nama ?? ""),
    nip: String(r.nip ?? ""),
    tempat_lahir: r.tempat_lahir == null ? null : String(r.tempat_lahir),
    tanggal_lahir: r.tanggal_lahir == null ? null : String(r.tanggal_lahir),
    pangkat_golongan: String(r.pangkat_golongan ?? "-"),
    tmt_pangkat_terakhir: r.tmt_pangkat_terakhir == null ? null : String(r.tmt_pangkat_terakhir),
    jabatan: String(r.jabatan ?? "-"),
    tmt_jabatan_terakhir: r.tmt_jabatan_terakhir == null ? null : String(r.tmt_jabatan_terakhir),
    bidang: String(r.bidang ?? "-"),
    status_kepegawaian: String(r.status_kepegawaian ?? "-"),
    sisa_cuti_tahun_lalu: Number(r.sisa_cuti_tahun_lalu ?? 0),
    cuti_tahun_ini: Number(r.cuti_tahun_ini ?? 0),
  }));

  const dataPetaJabatan: PetaJabatanBUP[] = rowsJabatan.map((r) => ({
    id: Number(r.id),
    nama_jabatan: String(r.nama_jabatan ?? ""),
    bup: Number(r.bup ?? 58), // Default ke 58 jika null
  }));

  return (
    <div className="p-6 md:px-24 md:py-12 mx-auto bg-slate-50 w-full">
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="animate-fade-up flex flex-col lg:flex-row lg:justify-between lg:items-end gap-5 mb-4">
        {/* ===================================================
            TITLE
        =================================================== */}

        <div>
          <div className="inline-flex items-center space-x-2 bg-amber-100/50 text-amber-500 px-3 py-1 rounded-full mb-2 lg:mb-3 text-[10px] lg:text-xs font-black tracking-widest uppercase border border-amber-200">
            <span>Database</span>
          </div>

          <h1 className="text-3xl lg:text-4xl font-black text-[#15406A] tracking-tight">Data Pegawai</h1>

          <p className="text-gray-500 mt-1 lg:mt-2 font-medium text-sm lg:text-base">Platform Analisis Cerdas SDM BBPVP Makassar.</p>
        </div>

      </div>

      {/* =====================================================
          TABLE
      ===================================================== */}

      {/* --- KIRIM PROPS DATAPANGKAT KESINI --- */}
      <TabelPegawaiClient data={data} dataPetaJabatan={dataPetaJabatan} />
    </div>
  );
}
