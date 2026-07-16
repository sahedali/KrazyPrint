import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, LayoutDashboard, Menu, X } from 'lucide-react';

import StepProgressBar from './components/StepProgressBar';
import LandingPage    from './pages/LandingPage';
import HomePage        from './pages/HomePage';
import PrintSetup      from './pages/PrintSetup';
import ReviewOrder     from './pages/ReviewOrder';
import AdminPage       from './pages/AdminPage';
import { DEFAULT_SETTINGS } from './components/PrintSettingsForm';

// ── Page transition variants ──────────────────────────────────
const pageVariants = {
  initial: { opacity: 0, x: 24 },
  animate: { opacity: 1, x: 0 },
  exit:    { opacity: 0, x: -24 },
};

// ── Order Wizard navbar (minimal, shown only on /order) ───────
function OrderNavbar() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="glass border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => navigate('/')} className="flex items-center gap-2.5 group bg-transparent border-none cursor-pointer">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 flex items-center justify-center shadow-blue-glow transition-transform group-hover:scale-105">
            <Printer size={18} className="text-white" />
          </div>
          <div>
            <span className="text-lg font-extrabold text-slate-900 leading-none">DocumentsPrint</span>
            <span className="block text-xs text-slate-400 font-medium leading-none">Professional Printing</span>
          </div>
        </button>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => navigate('/')}
            className="text-sm font-medium px-4 py-2 rounded-xl transition-colors text-slate-500 hover:bg-slate-100"
          >
            ← Back to Home
          </button>
          <Link
            to="/admin"
            className="text-sm font-medium px-4 py-2 rounded-xl transition-colors text-slate-500 hover:bg-slate-100 flex items-center gap-1.5"
          >
            <LayoutDashboard size={15} /> Admin
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="sm:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-1 overflow-hidden"
          >
            <button
              onClick={() => { setMobileOpen(false); navigate('/'); }}
              className="block w-full text-left text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-slate-100 text-slate-700"
            >
              ← Back to Home
            </button>
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-slate-100 text-slate-700"
            >
              📊 Admin Dashboard
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// ── Wizard (steps 1–3) ────────────────────────────────────────
function PrintWizard() {
  const [step,     setStep]     = useState(1);
  const [fileData, setFileData] = useState(null);
  const [settings, setSettings] = useState({ ...DEFAULT_SETTINGS });

  const handleFileUploaded = (data) => {
    setFileData(data);
    if (data) setStep(2);        // auto-advance when file ready
  };

  const goToReview  = () => setStep(3);
  const goToConfig  = () => setStep(2);

  return (
    <div>
      <OrderNavbar />

      {/* Step Progress */}
      <div className="bg-white border-b border-slate-100 py-5 px-4">
        <StepProgressBar currentStep={step} />
      </div>

      {/* Pages */}
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
            <HomePage onFileUploaded={handleFileUploaded} fileData={fileData} />
          </motion.div>
        )}
        {step === 2 && (
          <motion.div key="step2" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
            <PrintSetup settings={settings} onSettingsChange={setSettings} onNext={goToReview} />
          </motion.div>
        )}
        {step === 3 && (
          <motion.div key="step3" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
            <ReviewOrder fileData={fileData} settings={settings} onBack={goToConfig} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"      element={<LandingPage />} />
        <Route path="/order" element={<PrintWizard />} />
        <Route path="/admin" element={<AdminPage />}   />
      </Routes>
    </BrowserRouter>
  );
}
