import { motion } from 'framer-motion';
import { Settings2, ArrowRight } from 'lucide-react';
import PrintSettingsForm from '../components/PrintSettingsForm';
import PriceSummary from '../components/PriceSummary';
import { usePriceCalculator } from '../hooks/usePriceCalculator';

export default function PrintSetup({ settings, onSettingsChange, onNext }) {
  const { total, breakdown } = usePriceCalculator(settings);

  return (
    <div className="min-h-screen gradient-bg pb-16">
      <div className="max-w-7xl mx-auto px-4 pt-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center">
              <Settings2 size={18} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Configure Print Settings</h2>
          </div>
          <p className="text-slate-500 ml-12">Customise every detail of your print order</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Settings Form */}
          <div className="flex-1 min-w-0">
            <PrintSettingsForm settings={settings} onChange={onSettingsChange} />
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:w-80 lg:sticky lg:top-8 space-y-4">
            <PriceSummary breakdown={breakdown} total={total} settings={settings} />

            <button
              onClick={onNext}
              className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base"
            >
              Review Order
              <ArrowRight size={18} />
            </button>

            <p className="text-center text-xs text-slate-400">
              You can edit settings anytime before confirming
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
