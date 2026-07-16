import { motion, AnimatePresence } from 'framer-motion';
import { IndianRupee, TrendingUp, Zap } from 'lucide-react';

function PriceRow({ label, value, accent = false }) {
  return (
    <div className={`flex items-center justify-between py-2 ${accent ? 'text-white' : 'text-blue-100'}`}>
      <span className="text-sm">{label}</span>
      <span className={`font-semibold text-sm ${value === 0 ? 'opacity-50' : ''}`}>
        ₹{value.toFixed(2)}
      </span>
    </div>
  );
}

export default function PriceSummary({ breakdown, total, settings }) {
  const { pageCost = 0, laminationCost = 0, bindingCost = 0, finishingCost = 0 } = breakdown || {};

  return (
    <motion.div
      layout
      className="price-gradient rounded-2xl overflow-hidden shadow-blue-glow"
    >
      {/* Header */}
      <div className="px-6 pt-6 pb-4 border-b border-blue-700/30">
        <div className="flex items-center gap-2 mb-1">
          <Zap size={16} className="text-blue-200" />
          <p className="text-blue-100 text-xs font-medium uppercase tracking-wider">Live Price Estimate</p>
        </div>
        <div className="flex items-end gap-1">
          <IndianRupee size={28} className="text-white mb-0.5" strokeWidth={2.5} />
          <AnimatePresence mode="wait">
            <motion.span
              key={total}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              className="text-5xl font-extrabold text-white tracking-tight"
            >
              {total.toFixed(2)}
            </motion.span>
          </AnimatePresence>
        </div>
        <p className="text-blue-200 text-xs mt-1">Estimated total (inclusive of all charges)</p>
      </div>

      {/* Breakdown */}
      <div className="px-6 py-4 space-y-0 divide-y divide-blue-700/20">
        <PriceRow label="📃 Print cost" value={pageCost} />
        {laminationCost > 0 && <PriceRow label="✨ Lamination" value={laminationCost} />}
        {bindingCost > 0    && <PriceRow label="📚 Binding"    value={bindingCost} />}
        {finishingCost > 0  && <PriceRow label="✂️ Finishing"   value={finishingCost} />}
      </div>

      {/* Summary tags */}
      <div className="px-6 pb-5">
        <div className="flex flex-wrap gap-2 mt-2">
          {settings && (
            <>
              <span className="text-xs bg-blue-700/40 text-blue-100 px-2.5 py-1 rounded-full">
                {settings.pages} pages × {settings.copies} cop{settings.copies > 1 ? 'ies' : 'y'}
              </span>
              <span className="text-xs bg-blue-700/40 text-blue-100 px-2.5 py-1 rounded-full">
                {settings.printType}
              </span>
              <span className="text-xs bg-blue-700/40 text-blue-100 px-2.5 py-1 rounded-full">
                {settings.paperSize} · {settings.gsm} GSM
              </span>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
