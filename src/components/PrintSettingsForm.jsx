import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Printer, Layers, FileType, Sun, Repeat2,
  AlignJustify, Hash, BookOpen, Sparkles, Scissors,
  ChevronDown, Info,
} from 'lucide-react';

/* ── Helper Components ───────────────────────────────── */
function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-9 h-9 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center">
        <Icon size={18} className="text-brand-600" />
      </div>
      <div>
        <p className="font-semibold text-slate-800 text-sm">{title}</p>
        {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
      </div>
    </div>
  );
}

function OptionGrid({ options, value, onChange, cols = 3 }) {
  return (
    <div className={`grid gap-2`} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`option-card text-xs py-2.5 ${value === opt.value ? 'option-card-active' : ''}`}
        >
          {opt.icon && <span className="block mb-1">{opt.icon}</span>}
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function Toggle({ checked, onChange, label, id }) {
  return (
    <div className="flex items-center justify-between">
      <label htmlFor={id} className="text-sm font-medium text-slate-700 cursor-pointer">{label}</label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`toggle-track border-2 transition-colors duration-250 ${checked ? 'bg-brand-600 border-brand-600' : 'bg-slate-200 border-slate-200'}`}
      >
        <div className={`toggle-thumb ${checked ? 'toggle-thumb-active' : ''}`} />
      </button>
    </div>
  );
}

function SelectInput({ id, value, onChange, options, label }) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="select-field pr-10"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
    </div>
  );
}

/* ── Default Settings ────────────────────────────────── */
export const DEFAULT_SETTINGS = {
  pages: 1,
  paperSize: 'A4',
  paperType: 'Bond',
  gsm: 80,
  printType: 'Black & White',
  printSide: 'Single-side',
  orientation: 'Portrait',
  pageRange: 'All',
  copies: 1,
  binding: 'None',
  lamination: false,
  finishing: [],
  notes: '',
};

/* ── Main Component ──────────────────────────────────── */
export default function PrintSettingsForm({ settings, onChange }) {
  const update = (field) => (val) => onChange({ ...settings, [field]: val });

  const toggleFinishing = (item) => {
    const list = settings.finishing || [];
    const next = list.includes(item) ? list.filter((f) => f !== item) : [...list, item];
    onChange({ ...settings, finishing: next });
  };

  return (
    <div className="space-y-8">
      {/* ── Paper Size ── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0 }}
        className="card"
      >
        <SectionTitle icon={Layers} title="Paper Size" subtitle="Select paper dimensions" />
        <OptionGrid
          cols={3}
          value={settings.paperSize}
          onChange={update('paperSize')}
          options={[
            { value: 'A3',     label: 'A3' },
            { value: 'A4',     label: 'A4' },
            { value: 'A5',     label: 'A5' },
            { value: 'Letter', label: 'Letter' },
            { value: 'Legal',  label: 'Legal' },
            { value: 'Custom', label: 'Custom' },
          ]}
        />
      </motion.div>

      {/* ── Paper Type & GSM ── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="card"
      >
        <SectionTitle icon={FileType} title="Paper Type & GSM" subtitle="Choose paper finish and weight" />
        <div className="space-y-4">
          <div>
            <label className="label">Paper Type</label>
            <OptionGrid
              cols={3}
              value={settings.paperType}
              onChange={update('paperType')}
              options={[
                { value: 'Bond',   label: '📄 Bond' },
                { value: 'Matte',  label: '🌫️ Matte' },
                { value: 'Glossy', label: '✨ Glossy' },
              ]}
            />
          </div>
          <div>
            <label className="label">GSM (Paper Weight)</label>
            <SelectInput
              id="gsm-select"
              value={String(settings.gsm)}
              onChange={(v) => update('gsm')(parseInt(v))}
              options={[
                { value: '70',  label: '70 GSM — Ultra Light' },
                { value: '80',  label: '80 GSM — Standard (Recommended)' },
                { value: '100', label: '100 GSM — Heavy' },
                { value: '120', label: '120 GSM — Premium' },
                { value: '180', label: '180 GSM — Card Stock' },
                { value: '250', label: '250 GSM — Professional Card' },
              ]}
            />
          </div>
        </div>
      </motion.div>

      {/* ── Print Type & Side ── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <SectionTitle icon={Printer} title="Print Type & Side" />
        <div className="space-y-4">
          {/* Color Toggle */}
          <div>
            <label className="label">Print Type</label>
            <div className="flex rounded-xl overflow-hidden border border-slate-200 p-1 gap-1 bg-slate-50">
              {['Black & White', 'Color'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => update('printType')(type)}
                  className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2
                    ${settings.printType === type
                      ? 'bg-white shadow-sm text-brand-600 border border-brand-200'
                      : 'text-slate-500 hover:text-slate-700'
                    }`}
                >
                  {type === 'Color' ? (
                    <span className="flex gap-0.5">
                      <span className="w-2 h-2 rounded-full bg-red-400" />
                      <span className="w-2 h-2 rounded-full bg-green-400" />
                      <span className="w-2 h-2 rounded-full bg-blue-400" />
                    </span>
                  ) : (
                    <span className="flex gap-0.5">
                      <span className="w-2 h-2 rounded-full bg-slate-800" />
                      <span className="w-2 h-2 rounded-full bg-slate-400" />
                    </span>
                  )}
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Print Side */}
          <div>
            <label className="label">Print Side</label>
            <OptionGrid
              cols={2}
              value={settings.printSide}
              onChange={update('printSide')}
              options={[
                { value: 'Single-side', label: '◻ Single-side' },
                { value: 'Double-side', label: '◼ Double-side' },
              ]}
            />
          </div>

          {/* Orientation */}
          <div>
            <label className="label">Orientation</label>
            <OptionGrid
              cols={2}
              value={settings.orientation}
              onChange={update('orientation')}
              options={[
                { value: 'Portrait',  label: '📄 Portrait' },
                { value: 'Landscape', label: '📑 Landscape' },
              ]}
            />
          </div>
        </div>
      </motion.div>

      {/* ── Pages & Copies ── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="card"
      >
        <SectionTitle icon={AlignJustify} title="Pages & Copies" />
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="pages-input">Total Pages</label>
            <input
              id="pages-input"
              type="number"
              min={1}
              max={9999}
              value={settings.pages}
              onChange={(e) => update('pages')(Math.max(1, parseInt(e.target.value) || 1))}
              className="input-field"
            />
          </div>
          <div>
            <label className="label" htmlFor="copies-input">Copies</label>
            <input
              id="copies-input"
              type="number"
              min={1}
              max={9999}
              value={settings.copies}
              onChange={(e) => update('copies')(Math.max(1, parseInt(e.target.value) || 1))}
              className="input-field"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="label" htmlFor="page-range">
            Page Range
            <span className="ml-2 text-xs text-slate-400 font-normal">(e.g. All, 1-5, 8, 10-15)</span>
          </label>
          <input
            id="page-range"
            type="text"
            placeholder="All"
            value={settings.pageRange}
            onChange={(e) => update('pageRange')(e.target.value)}
            className="input-field"
          />
        </div>
      </motion.div>

      {/* ── Binding & Finishing ── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card"
      >
        <SectionTitle icon={BookOpen} title="Binding & Finishing" />
        <div className="space-y-5">
          <div>
            <label className="label">Binding Type</label>
            <OptionGrid
              cols={3}
              value={settings.binding}
              onChange={update('binding')}
              options={[
                { value: 'None',         label: '✖ None' },
                { value: 'Spiral',       label: '🌀 Spiral' },
                { value: 'Hard Binding', label: '📚 Hard Binding' },
              ]}
            />
          </div>

          <div className="space-y-3 pt-1">
            <Toggle
              id="lamination-toggle"
              label="Lamination"
              checked={settings.lamination}
              onChange={update('lamination')}
            />
            <div className="border-t border-slate-100 pt-3">
              <label className="label mb-3">Finishing</label>
              <div className="flex gap-3">
                {['Cutting', 'Stapling'].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => toggleFinishing(f)}
                    className={`option-card flex-1 ${
                      (settings.finishing || []).includes(f) ? 'option-card-active' : ''
                    }`}
                  >
                    {f === 'Cutting' ? '✂️' : '📌'} {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Notes ── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="card"
      >
        <SectionTitle icon={Info} title="Additional Notes" subtitle="Any special instructions?" />
        <textarea
          id="notes-textarea"
          rows={3}
          placeholder="E.g. Print front cover in color, rest in B&W. Handle with care."
          value={settings.notes}
          onChange={(e) => update('notes')(e.target.value)}
          className="input-field resize-none"
        />
      </motion.div>
    </div>
  );
}
