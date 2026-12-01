-- Fitur Status Aktif/Nonaktif Pegawai BBPVP Makassar
-- Jalankan satu kali pada database Neon yang digunakan aplikasi.

ALTER TABLE data_pegawai
  ADD COLUMN IF NOT EXISTS status_aktif BOOLEAN NOT NULL DEFAULT TRUE;

CREATE TABLE IF NOT EXISTS riwayat_status_pegawai (
  id BIGSERIAL PRIMARY KEY,
  pegawai_id INTEGER NOT NULL REFERENCES data_pegawai(id) ON DELETE CASCADE,
  status_aktif BOOLEAN NOT NULL,
  tanggal_berlaku DATE NOT NULL DEFAULT CURRENT_DATE,
  keterangan TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_riwayat_status_pegawai_pegawai_tanggal
  ON riwayat_status_pegawai (pegawai_id, tanggal_berlaku DESC, created_at DESC);

-- Semua pegawai yang sudah ada dianggap aktif pada saat fitur pertama kali diterapkan.
-- NOT EXISTS mencegah catatan awal dibuat berulang kali jika migrasi dijalankan ulang.
INSERT INTO riwayat_status_pegawai (pegawai_id, status_aktif, tanggal_berlaku, keterangan)
SELECT p.id, TRUE, CURRENT_DATE, 'Status awal saat fitur status pegawai diterapkan.'
FROM data_pegawai p
WHERE NOT EXISTS (
  SELECT 1
  FROM riwayat_status_pegawai r
  WHERE r.pegawai_id = p.id
);
