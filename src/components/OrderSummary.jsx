import { motion } from 'framer-motion';
import {
  FileText, Layers, Printer, Hash, BookOpen, Scissors,
  AlignJustify, IndianRupee, CheckCircle2, Info,
} from 'lucide-react';

function Row({ icon: Icon, label, value }) {
  if (!value && value !== 0) return null;
  return (
    <div className="flex items-start gap-3 py-3 border-b border-slate-100 last:border-0">
      <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon size={15} className="text-slate-500" />
      </div>
      <div className="flex-1">
        <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">{label}</p>
        <p className="text-sm font-semibold text-slate-800 mt-0.5">{value}</p>
      </div>
    </div>
  );
}

export default function OrderSummary({ fileData, settings, priceResult }) {
  const { total = 0, breakdown = {} } = priceResult || {};
  const { pageCost = 0, laminationCost = 0, bindingCost = 0, finishingCost = 0 } = breakdown;

  return (
    <div className="space-y-6">
      {/* File Info */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0 }}
        className="card"
      >
        <div className="flex items-center gap-2 mb-4">
          <FileText size={18} className="text-brand-500" />
          <h3 className="font-bold text-slate-800">File Details</h3>
        </div>
        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
          <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center">
            <FileText size={22} className="text-brand-600" />
          </div>
          <div>
            <p className="font-semibold text-slate-800 text-sm">{fileData?.fileName || 'Unknown file'}</p>
            <p className="text-xs text-slate-400 mt-0.5 capitalize">
              {fileData?.fileType?.split('/')[1]?.toUpperCase() || 'File'} ·{' '}
              {fileData?.fileSize ? `${(fileData.fileSize / 1024).toFixed(1)} KB` : ''}
            </p>
          </div>
          <CheckCircle2 size={20} className="text-green-500 ml-auto" />
        </div>
      </motion.div>

      {/* Print Configuration */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="card"
      >
        <div className="flex items-center gap-2 mb-2">
          <Printer size={18} className="text-brand-500" />
          <h3 className="font-bold text-slate-800">Print Configuration</h3>
        </div>
        <Row icon={Layers}       label="Paper Size"   value={settings.paperSize} />
        <Row icon={FileText}     label="Paper Type"   value={`${settings.paperType} · ${settings.gsm} GSM`} />
        <Row icon={Printer}      label="Print Type"   value={settings.printType} />
        <Row icon={AlignJustify} label="Print Side"   value={settings.printSide} />
        <Row icon={AlignJustify} label="Orientation"  value={settings.orientation} />
        <Row icon={Hash}         label="Pages"        value={`${settings.pages} page(s) · ${settings.pageRange}`} />
        <Row icon={Hash}         label="Copies"       value={settings.copies} />
        <Row icon={BookOpen}     label="Binding"      value={settings.binding} />
        <Row icon={Scissors}     label="Lamination"   value={settings.lamination ? 'Yes' : 'No'} />
        <Row
          icon={Scissors}
          label="Finishing"
          value={
            settings.finishing?.length > 0
              ? settings.finishing.join(', ')
              : 'None'
          }
        />
        {settings.notes && <Row icon={Info} label="Notes" value={settings.notes} />}
      </motion.div>

      {/* Price Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <div className="flex items-center gap-2 mb-4">
          <IndianRupee size={18} className="text-brand-500" />
          <h3 className="font-bold text-slate-800">Price Breakdown</h3>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between text-sm text-slate-600">
            <span>Print cost ({settings.pages * settings.copies} effective pages)</span>
            <span className="font-medium">₹{pageCost.toFixed(2)}</span>
          </div>
          {laminationCost > 0 && (
            <div className="flex justify-between text-sm text-slate-600">
              <span>Lamination</span>
              <span className="font-medium">₹{laminationCost.toFixed(2)}</span>
            </div>
          )}
          {bindingCost > 0 && (
            <div className="flex justify-between text-sm text-slate-600">
              <span>Binding ({settings.binding})</span>
              <span className="font-medium">₹{bindingCost.toFixed(2)}</span>
            </div>
          )}
          {finishingCost > 0 && (
            <div className="flex justify-between text-sm text-slate-600">
              <span>Finishing ({(settings.finishing || []).join(', ')})</span>
              <span className="font-medium">₹{finishingCost.toFixed(2)}</span>
            </div>
          )}
          <div className="border-t border-slate-200 pt-3 mt-1 flex justify-between items-center">
            <span className="font-bold text-slate-800">Total Amount</span>
            <div className="flex items-center gap-1">
              <span className="text-2xl font-extrabold text-brand-600">₹{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
