import { motion } from 'framer-motion';
import { ArrowRight, Printer, Shield, Zap, Star } from 'lucide-react';
import FileUploader from '../components/FileUploader';

const FEATURES = [
  { icon: Zap,     title: 'Instant Upload',   desc: 'Drag & drop any PDF, DOC or image' },
  { icon: Printer, title: 'Pro Printing',      desc: 'Color, B&W, binding & more options' },
  { icon: Shield,  title: 'Secure & Fast',     desc: 'Your files are encrypted & safe' },
];

export default function HomePage({ onFileUploaded, fileData }) {
  return (
    <div className="min-h-screen gradient-bg">
      {/* Hero */}
      <div className="text-center pt-16 pb-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-5">
            <Star size={12} fill="currentColor" />
            Professional Printing · Delivered Fast
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
            Print Your Documents{' '}
            <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
              Professionally
            </span>
          </h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto leading-relaxed">
            Upload once. Configure your ideal print settings. Get premium quality prints delivered to your door.
          </p>
        </motion.div>
      </div>

      {/* Feature Pills */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="flex flex-wrap justify-center gap-4 px-4 mb-10"
      >
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="flex items-center gap-3 bg-white border border-slate-100 rounded-2xl px-5 py-3 shadow-card"
          >
            <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center">
              <f.icon size={18} className="text-brand-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">{f.title}</p>
              <p className="text-xs text-slate-400">{f.desc}</p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Upload Box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="max-w-2xl mx-auto px-4"
      >
        <div className="card card-hover">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-800">Upload Your File</h2>
              <p className="text-sm text-slate-400 mt-0.5">Supported: PDF, DOC, DOCX, JPG, PNG · Max 50 MB</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center">
              <Printer size={20} className="text-brand-600" />
            </div>
          </div>
          <FileUploader onFileUploaded={onFileUploaded} />
        </div>
      </motion.div>
    </div>
  );
}
