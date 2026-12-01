"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ubahStatusPegawai } from "./actions";

type Props = { pegawaiId: number; nama: string; statusAktif: boolean };

export default function StatusPegawaiButton({ pegawaiId, nama, statusAktif }: Props) {
  const [open, setOpen] = useState(false);
  const [tanggal, setTanggal] = useState(new Date().toISOString().slice(0, 10));
  const [keterangan, setKeterangan] = useState("");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function submit() {
    setMessage("");
    startTransition(async () => {
      const result = await ubahStatusPegawai(pegawaiId, !statusAktif, tanggal, keterangan);
      setMessage(result.message);
      if (result.success) {
        setOpen(false);
        setKeterangan("");
        router.refresh();
      }
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setMessage("");
          setOpen(true);
        }}
        className={`px-2 py-1 rounded-lg border text-[10px] font-bold transition ${statusAktif ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100" : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"}`}
      >
        {statusAktif ? "Nonaktifkan" : "Aktifkan"}
      </button>
      {open && (
        <div className="fixed inset-0 z-[100] bg-slate-950/50 p-4 flex items-center justify-center" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="text-lg font-black text-slate-800">{statusAktif ? "Nonaktifkan Pegawai" : "Aktifkan Kembali Pegawai"}</h2>
            <p className="mt-1 text-sm text-slate-500">{nama}</p>
            <label className="block mt-5 text-xs font-bold text-slate-700">Tanggal berlaku</label>
            <input type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-gray-900" />
            <label className="block mt-4 text-xs font-bold text-slate-700">{statusAktif ? "Keterangan / alasan nonaktif" : "Keterangan (opsional)"}</label>
            <textarea
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              rows={3}
              placeholder={statusAktif ? "Masukkan alasan pegawai dinonaktifkan" : "Contoh: Pegawai aktif kembali"}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-gray-900"
            />
            {message && <p className="mt-3 text-sm text-rose-600">{message}</p>}
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" disabled={pending} onClick={() => setOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-slate-600">
                Batal
              </button>
              <button type="button" disabled={pending || !tanggal || (statusAktif && !keterangan.trim())} onClick={submit} className="rounded-xl bg-[#15406A] px-4 py-2 text-sm font-bold text-white disabled:opacity-50">
                {pending ? "Menyimpan..." : "Simpan Status"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
