import React from 'react';
import { ParticipantPTJ, calculateParticipantTotals } from '../utils/ptjEngine';

interface DprChecklistBarProps {
  participant: ParticipantPTJ;
  lokasiAsal: string;
  labelTransporDarat: string;
  onChange: (patch: Partial<ParticipantPTJ>) => void;
}

export const DprChecklistBar: React.FC<DprChecklistBarProps> = ({
  participant: p,
  lokasiAsal,
  labelTransporDarat,
  onChange,
}) => {
  const calc = calculateParticipantTotals(p);
  const asalLabel = lokasiAsal?.trim() || 'Jakarta';
  const daratLabel = labelTransporDarat?.trim() || 'Transportasi Darat (Jabodetabek)';

  const showUangHarian = p.dprIncludeUangHarian !== false;
  const showTransDaratGroup = p.dprIncludeTransportasiDarat !== false;
  const showTaksiAsal = showTransDaratGroup && p.dprIncludeTaksiAsal !== false;
  const showTaksiProvinsi =
    showTransDaratGroup && p.dprIncludeTaksiProvinsi !== false;
  const showTransporDarat =
    showTransDaratGroup && p.dprIncludeTransporDarat !== false;
  const showRepresentatif = p.dprIncludeRepresentatif !== false;

  const handleHideZeroItems = () => {
    const hasTaksiAsal = calc.biayaTaksiAsal > 0;
    const hasTaksiProv = calc.biayaTaksiProvinsi > 0;
    const hasTransDarat = calc.biayaTransporDarat > 0;
    const hasAnyDarat = hasTaksiAsal || hasTaksiProv || hasTransDarat;

    onChange({
      dprIncludeUangHarian: calc.totalUangHarian > 0,
      dprIncludeTransportasiDarat: hasAnyDarat,
      dprIncludeTaksiAsal: hasTaksiAsal,
      dprIncludeTaksiProvinsi: hasTaksiProv,
      dprIncludeTransporDarat: hasTransDarat,
      dprIncludeRepresentatif: calc.totalRepresentasi > 0,
    });
  };

  const handleShowAllItems = () => {
    onChange({
      dprIncludeUangHarian: true,
      dprIncludeTransportasiDarat: true,
      dprIncludeTaksiAsal: true,
      dprIncludeTaksiProvinsi: true,
      dprIncludeTransporDarat: true,
      dprIncludeRepresentatif: true,
    });
  };

  return (
    <div
      data-testid="dpr-checklist-bar"
      className="bg-emerald-50/90 border border-emerald-200 rounded-xl px-3.5 py-2.5 text-xs text-emerald-950 space-y-2 no-print"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-bold text-emerald-900">
          Ceklis Komponen Daftar Pengeluaran Riil ({p.nama || 'Pegawai'}):
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            data-testid="dpr-hide-zero-btn"
            onClick={handleHideZeroItems}
            className="px-2 py-1 text-[11px] font-semibold bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-lg"
          >
            Sembunyikan yang Rp 0
          </button>
          <button
            type="button"
            data-testid="dpr-show-all-btn"
            onClick={handleShowAllItems}
            className="px-2 py-1 text-[11px] font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-lg"
          >
            Centang Semua
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <label className="inline-flex items-center gap-1.5 cursor-pointer select-none font-medium">
          <input
            type="checkbox"
            data-testid="dpr-check-uang-harian"
            checked={showUangHarian}
            onChange={(e) =>
              onChange({ dprIncludeUangHarian: e.target.checked })
            }
            className="rounded border-emerald-400 text-emerald-700"
          />
          <span>Uang Harian</span>
        </label>

        <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 bg-white/80 border border-emerald-200 rounded-lg px-2.5 py-1">
          <label className="inline-flex items-center gap-1.5 cursor-pointer select-none font-bold text-emerald-950">
            <input
              type="checkbox"
              data-testid="dpr-check-transportasi-darat"
              checked={showTransDaratGroup && (showTaksiAsal || showTaksiProvinsi || showTransporDarat)}
              onChange={(e) => {
                const checked = e.target.checked;
                onChange({
                  dprIncludeTransportasiDarat: checked,
                  dprIncludeTaksiAsal: checked,
                  dprIncludeTaksiProvinsi: checked,
                  dprIncludeTransporDarat: checked,
                });
              }}
              className="rounded border-emerald-400 text-emerald-700"
            />
            <span>Transportasi Darat:</span>
          </label>

          <label className="inline-flex items-center gap-1 cursor-pointer select-none text-[11px] text-slate-700">
            <input
              type="checkbox"
              data-testid="dpr-check-taksi-asal"
              checked={showTaksiAsal}
              onChange={(e) => {
                const checked = e.target.checked;
                const anyRemaining =
                  checked || showTaksiProvinsi || showTransporDarat;
                onChange({
                  dprIncludeTaksiAsal: checked,
                  dprIncludeTransportasiDarat: anyRemaining,
                });
              }}
              className="rounded border-slate-300 text-emerald-700"
            />
            <span>Taksi {asalLabel}</span>
          </label>

          <label className="inline-flex items-center gap-1 cursor-pointer select-none text-[11px] text-slate-700">
            <input
              type="checkbox"
              data-testid="dpr-check-taksi-provinsi"
              checked={showTaksiProvinsi}
              onChange={(e) => {
                const checked = e.target.checked;
                const anyRemaining =
                  showTaksiAsal || checked || showTransporDarat;
                onChange({
                  dprIncludeTaksiProvinsi: checked,
                  dprIncludeTransportasiDarat: anyRemaining,
                });
              }}
              className="rounded border-slate-300 text-emerald-700"
            />
            <span>Taksi Provinsi</span>
          </label>

          <label className="inline-flex items-center gap-1 cursor-pointer select-none text-[11px] text-slate-700">
            <input
              type="checkbox"
              data-testid="dpr-check-transpor-darat"
              checked={showTransporDarat}
              onChange={(e) => {
                const checked = e.target.checked;
                const anyRemaining =
                  showTaksiAsal || showTaksiProvinsi || checked;
                onChange({
                  dprIncludeTransporDarat: checked,
                  dprIncludeTransportasiDarat: anyRemaining,
                });
              }}
              className="rounded border-slate-300 text-emerald-700"
            />
            <span>{daratLabel}</span>
          </label>
        </div>

        <label className="inline-flex items-center gap-1.5 cursor-pointer select-none font-medium">
          <input
            type="checkbox"
            data-testid="dpr-check-representatif"
            checked={showRepresentatif}
            onChange={(e) =>
              onChange({ dprIncludeRepresentatif: e.target.checked })
            }
            className="rounded border-emerald-400 text-emerald-700"
          />
          <span>Uang Representatif</span>
        </label>
      </div>
    </div>
  );
};
