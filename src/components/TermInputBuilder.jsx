import { useState } from 'react';
import { Plus, Sparkles, X } from 'lucide-react';
import { formatPolynomial, normalizeDescending } from '../utils/polyMath';

function SinglePolyEditor({ label, badgeColor, terms, onChange }) {
  const [coeffInput, setCoeffInput] = useState('2');
  const [expInput, setExpInput] = useState('2');
  const [errorMsg, setErrorMsg] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    const c = parseInt(coeffInput, 10);
    const ex = parseInt(expInput, 10);

    if (Number.isNaN(c) || Number.isNaN(ex)) {
      setErrorMsg('Enter valid integers for coeff and exp.');
      return;
    }
    if (c === 0) {
      setErrorMsg('Coefficient cannot be 0 (sparse structs skip zero terms).');
      return;
    }
    if (terms.length >= 6 && !terms.some((t) => t.exp === ex)) {
      setErrorMsg('Keep up to 6 terms for a clean visualization.');
      return;
    }

    setErrorMsg('');
    const updated = normalizeDescending([...terms, { coeff: c, exp: ex }]);
    onChange(updated.length > 0 ? updated : terms);
  };

  const handleRemove = (expToRemove) => {
    if (terms.length <= 1) return;
    onChange(terms.filter((t) => t.exp !== expToRemove));
  };

  return (
    <div className="rounded-xl border border-sand-200 bg-sand-50/80 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`rounded-md px-2 py-0.5 font-mono text-xs font-bold ${badgeColor}`}
          >
            {label}
          </span>
          <span className="font-mono text-sm font-bold text-cocoa-900">
            {formatPolynomial(terms)}
          </span>
        </div>
        <span className="text-[11px] font-medium text-cocoa-600">
          {terms.length} term{terms.length === 1 ? '' : 's'}
        </span>
      </div>

      {/* Current term chips */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {terms.map((t) => (
          <div
            key={`${t.exp}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sand-200 bg-white px-2.5 py-1 font-mono text-xs shadow-2xs"
          >
            <span className="font-bold text-turquoise-700">{t.coeff}</span>
            <span className="text-sand-300">|</span>
            <span className="font-bold text-cocoa-700">x^{t.exp}</span>
            {terms.length > 1 && (
              <button
                type="button"
                onClick={() => handleRemove(t.exp)}
                aria-label={`Remove term (${t.coeff}, ${t.exp})`}
                className="ml-0.5 rounded p-0.5 text-cocoa-400 transition hover:bg-rose-50 hover:text-rose-600"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Add term form */}
      <form onSubmit={handleAdd} className="mt-3 flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-1.5 text-xs font-medium text-cocoa-700">
          <span>coeff:</span>
          <input
            type="number"
            value={coeffInput}
            onChange={(e) => setCoeffInput(e.target.value)}
            className="w-16 rounded-lg border border-sand-300 bg-white px-2 py-1 font-mono text-xs text-cocoa-950 focus:border-turquoise-500 focus:ring-2 focus:ring-turquoise-200 focus:outline-none"
          />
        </label>
        <label className="flex items-center gap-1.5 text-xs font-medium text-cocoa-700">
          <span>exp:</span>
          <input
            type="number"
            value={expInput}
            onChange={(e) => setExpInput(e.target.value)}
            className="w-16 rounded-lg border border-sand-300 bg-white px-2 py-1 font-mono text-xs text-cocoa-950 focus:border-cocoa-500 focus:ring-2 focus:ring-sand-300 focus:outline-none"
          />
        </label>
        <button
          type="submit"
          className="inline-flex items-center gap-1 rounded-lg bg-cocoa-800 px-2.5 py-1 text-xs font-semibold text-sand-50 transition hover:bg-cocoa-700"
        >
          <Plus className="h-3.5 w-3.5" />
          Add / Merge Term
        </button>
      </form>
      {errorMsg && <p className="mt-1.5 text-xs font-medium text-rose-600">{errorMsg}</p>}
    </div>
  );
}

export default function TermInputBuilder({
  presets,
  activePresetId,
  onSelectPreset,
  p1,
  p2,
  onChangeP1,
  onChangeP2,
}) {
  return (
    <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-xs">
      <div className="flex flex-col justify-between gap-3 border-b border-sand-200 pb-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-turquoise-600" />
          <span className="text-sm font-bold text-cocoa-900">Presets &amp; Custom Term Input</span>
        </div>
        <span className="text-xs text-cocoa-600">
          Custom terms auto-sort in descending <code className="font-mono text-turquoise-700">exp</code> order
        </span>
      </div>

      {/* Preset buttons */}
      <div className="mt-3 flex flex-wrap gap-2">
        {presets.map((preset) => {
          const isActive = preset.id === activePresetId;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectPreset(preset)}
              className={`rounded-xl border px-3 py-1.5 text-left text-xs font-semibold transition ${
                isActive
                  ? 'border-turquoise-500 bg-turquoise-50 text-turquoise-900 ring-1 ring-turquoise-300'
                  : 'border-sand-200 bg-sand-50/70 text-cocoa-800 hover:border-turquoise-400 hover:bg-white'
              }`}
            >
              <span className="block font-bold">{preset.name}</span>
              <span className="font-mono text-[11px] font-normal text-cocoa-600">
                {preset.preview}
              </span>
            </button>
          );
        })}
      </div>

      {/* Custom editors */}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <SinglePolyEditor
          label="p1[]"
          badgeColor="bg-turquoise-100 text-turquoise-800"
          terms={p1}
          onChange={onChangeP1}
        />
        <SinglePolyEditor
          label="p2[]"
          badgeColor="bg-cocoa-100 text-cocoa-800"
          terms={p2}
          onChange={onChangeP2}
        />
      </div>
    </div>
  );
}
