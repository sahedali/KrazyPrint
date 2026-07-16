import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2, ArrowLeft, Printer, PartyPopper } from 'lucide-react';
import toast from 'react-hot-toast';
import OrderSummary from '../components/OrderSummary';
import { usePriceCalculator } from '../hooks/usePriceCalculator';
import { createPrintJob } from '../services/api';

export default function ReviewOrder({ fileData, settings, onBack, onOrderPlaced }) {
  const priceResult   = usePriceCalculator(settings);
  const [loading, setLoading]   = useState(false);
  const [success, setSuccess]   = useState(null);
  const [jobId,   setJobId]     = useState(null);
  const [error,   setError]     = useState('');

  const handleConfirm = async () => {
    setLoading(true);
    setError('');
    try {
      const payload = {
        file_name:   fileData.fileName,
        file_url:    fileData.fileUrl,
        file_type:   fileData.fileType,
        pages:       settings.pages,
        paper_size:  settings.paperSize,
        paper_type:  settings.paperType,
        gsm:         settings.gsm,
        print_type:  settings.printType,
        print_side:  settings.printSide,
        orientation: settings.orientation,
        page_range:  settings.pageRange,
        copies:      settings.copies,
        binding:     settings.binding,
        lamination:  settings.lamination ? 1 : 0,
        finishing:   settings.finishing,
        notes:       settings.notes,
      };

      const res = await createPrintJob(payload);
      if (res.success) {
        setJobId(res.data.id);
        setSuccess(true);
        toast.success(`Order #${res.data.id} placed successfully! 🎉`);
        onOrderPlaced && onOrderPlaced(res.data.id);
      }
    } catch (e) {
      setError(e.message || 'Failed to place order. Please try again.');
      toast.error(e.message || 'Order failed.');
    } finally {
      setLoading(false);
    }
  };

  // ── Success State ───────────────────────────────────────────
  if (success) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
          className="card max-w-md w-full text-center py-12 px-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-24 h-24 bg-green-50 border-2 border-green-200 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 size={48} className="text-green-500" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <PartyPopper size={20} className="text-amber-500" />
              <h2 className="text-2xl font-extrabold text-slate-900">Order Placed!</h2>
              <PartyPopper size={20} className="text-amber-500" />
            </div>
            <p className="text-slate-500 mb-6">
              Your print job has been received and is being processed.
            </p>
            <div className="bg-brand-50 border border-brand-200 rounded-xl p-4 mb-6">
              <p className="text-xs text-brand-600 font-semibold uppercase tracking-wide mb-1">Order Reference</p>
              <p className="text-3xl font-extrabold text-brand-700">#{jobId}</p>
            </div>
            <div className="space-y-2 text-sm text-slate-500 mb-8">
              <p>💳 You'll be billed <span className="font-bold text-slate-700">₹{priceResult.total.toFixed(2)}</span> upon pickup</p>
              <p>📦 Status: <span className="font-semibold text-amber-600">Pending</span></p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => window.location.href = '/admin'}
                className="btn-secondary flex-1 text-sm"
              >
                Track Order
              </button>
              <button
                onClick={() => window.location.reload()}
                className="btn-primary flex-1 text-sm"
              >
                New Order
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // ── Review State ─────────────────────────────────────────────
  return (
    <div className="min-h-screen gradient-bg pb-16">
      <div className="max-w-5xl mx-auto px-4 pt-8">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center">
              <Printer size={18} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Review Your Order</h2>
          </div>
          <p className="text-slate-500 ml-12">Double-check everything before placing your order</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Summary */}
          <div className="flex-1">
            <OrderSummary fileData={fileData} settings={settings} priceResult={priceResult} />
          </div>

          {/* Confirm Panel */}
          <div className="lg:w-80 space-y-4">
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="card"
            >
              <h3 className="font-bold text-slate-800 mb-4">Confirm Order</h3>

              {/* Total */}
              <div className="bg-gradient-to-r from-brand-600 to-accent-500 rounded-xl p-4 mb-4 text-white text-center">
                <p className="text-blue-100 text-xs mb-1">Total Amount</p>
                <p className="text-3xl font-extrabold">₹{priceResult.total.toFixed(2)}</p>
                <p className="text-blue-200 text-xs mt-1">Pay at pickup / delivery</p>
              </div>

              {error && (
                <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl p-3 mb-3">
                  {error}
                </p>
              )}

              <button
                onClick={handleConfirm}
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base mb-3"
              >
                {loading ? (
                  <><Loader2 size={18} className="animate-spin" /> Processing…</>
                ) : (
                  <><CheckCircle2 size={18} /> Place Order</>
                )}
              </button>

              <button
                onClick={onBack}
                disabled={loading}
                className="btn-secondary w-full flex items-center justify-center gap-2 py-3 text-sm"
              >
                <ArrowLeft size={16} /> Edit Settings
              </button>
            </motion.div>

            <div className="text-xs text-slate-400 text-center space-y-1">
              <p>🔒 Your file is stored securely</p>
              <p>⚡ Orders are typically ready within 24 hours</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
