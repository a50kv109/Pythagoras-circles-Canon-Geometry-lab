import React, { useState } from 'react';
import { importTrianglePassport } from '../../integrations/tpe/index.ts';
import type { PassportImportResult } from '../../integrations/tpe/types.ts';

interface Props {
  currentA: number;
  currentB: number;
  geometryOrigin: 'manual' | 'imported' | 'modified';
  onApply: (result: PassportImportResult) => void;
  onRestoreManual: () => void;
}

export const TpePassportPanel: React.FC<Props> = ({ currentA, currentB, geometryOrigin, onApply, onRestoreManual }) => {
  const [result, setResult] = useState<PassportImportResult | null>(null);
  const [lastValidResult, setLastValidResult] = useState<PassportImportResult | null>(null);
  const [busy, setBusy] = useState(false);
  const onFile = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    try {
      const imported = await importTrianglePassport(await file.text());
      setResult(imported);
      if (imported.triangle) setLastValidResult(imported);
    }
    finally { setBusy(false); }
  };

  return <section className="rounded-xl border border-indigo-200 bg-white p-4 shadow-xs space-y-3" aria-label="TPE passport import">
    <div className="flex items-center justify-between">
      <h3 className="text-sm font-bold text-slate-900">Import TPE Passport</h3>
      <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold uppercase text-slate-600">Geometry: {geometryOrigin}</span>
    </div>
    <label className="block text-xs font-medium text-slate-700">
      Select TGP 1.0 or TPE 1.1 JSON
      <input aria-label="Import TPE Passport" className="mt-1 block w-full text-xs file:mr-2 file:rounded file:border-0 file:bg-indigo-50 file:px-3 file:py-2 file:text-indigo-700" type="file" accept="application/json,.json" onChange={(e) => void onFile(e.target.files?.[0])} />
    </label>
    {busy && <p role="status" className="text-xs text-slate-500">Verifying passport…</p>}
    {result && <div className="space-y-2 text-xs">
      <div className={`rounded-md p-2 ${result.triangle ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'}`} role="status">
        {result.triangle ? 'Verified unique triangle; review before applying.' : `Not applicable (${result.diagnostics.status}).`}
      </div>
      <dl className="grid grid-cols-2 gap-x-2 gap-y-1 font-mono">
        <dt>Format/version</dt><dd>{result.diagnostics.format ?? 'unsupported'}</dd>
        <dt>Passport ID</dt><dd className="break-all">{result.triangle?.id ?? '—'}</dd>
        <dt>Domain / exactness</dt><dd>{result.triangle ? `${result.triangle.domain} / ${result.triangle.exactness}` : '—'}</dd>
        <dt>A / B / C</dt><dd>{result.triangle ? `${result.triangle.A} / ${result.triangle.B} / ${result.triangle.C}` : '—'}</dd>
        <dt>r / S / P / p</dt><dd>{result.triangle ? `${result.triangle.r ?? '—'} / ${result.triangle.S ?? '—'} / ${result.triangle.P ?? '—'} / ${result.triangle.p ?? '—'}` : '—'}</dd>
        <dt>TGP content digest</dt><dd>{result.diagnostics.tgpDigestValid === null ? 'not checked' : result.diagnostics.tgpDigestValid ? 'PASS' : 'FAIL'}</dd>
        {result.diagnostics.tpeDigestValid !== undefined && <><dt>TPE wrapper digest</dt><dd>{result.diagnostics.tpeDigestValid === null ? 'not checked' : result.diagnostics.tpeDigestValid ? 'PASS' : 'FAIL'}</dd></>}
        <dt>Math invariants</dt><dd>{result.diagnostics.mathematicalValid ? 'PASS' : 'FAIL'}</dd>
      </dl>
      {!!result.diagnostics.errors.length && <ul className="list-disc pl-5 text-rose-700">{result.diagnostics.errors.map((e, i) => <li key={i}>{e}</li>)}</ul>}
      {result.triangle && <button className="rounded-md bg-indigo-700 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-800" onClick={() => onApply(result)}>Apply verified triangle</button>}
      <details><summary className="cursor-pointer text-slate-600">Inspect original passport JSON</summary><pre className="mt-2 max-h-52 overflow-auto rounded bg-slate-50 p-2 text-[10px]">{JSON.stringify(result.original, null, 2)}</pre></details>
    </div>}
    {lastValidResult && lastValidResult !== result && <div className="rounded-md border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-900">
      <p className="font-semibold">Previously verified passport retained: {lastValidResult.triangle?.id}</p>
      <p>Original {lastValidResult.triangle?.source} JSON remains available even after another file is rejected.</p>
      <details><summary className="cursor-pointer">Inspect retained passport JSON</summary><pre className="mt-2 max-h-52 overflow-auto rounded bg-white p-2 text-[10px]">{JSON.stringify(lastValidResult.original, null, 2)}</pre></details>
      <button className="mt-2 rounded border border-emerald-400 px-2 py-1" onClick={() => onApply(lastValidResult)}>Apply retained verified passport</button>
    </div>}
    {geometryOrigin !== 'manual' && <div className="space-y-1 border-t pt-2 text-xs">
      <p>Current Canon runtime legs: vertical a={currentA}, horizontal b={currentB}.</p>
      <button className="rounded border px-2 py-1 text-slate-700 hover:bg-slate-50" onClick={onRestoreManual}>Restore previous manual triangle</button>
    </div>}
  </section>;
};
