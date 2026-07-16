import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const steps = [
  { id: 1, label: 'Upload File', sub: 'Choose your document' },
  { id: 2, label: 'Print Settings', sub: 'Configure options' },
  { id: 3, label: 'Review & Pay', sub: 'Confirm your order' },
];

export default function StepProgressBar({ currentStep }) {
  return (
    <div className="flex items-center justify-center w-full max-w-2xl mx-auto">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center flex-1 last:flex-none">
          {/* Step bubble */}
          <div className="flex flex-col items-center">
            <motion.div
              initial={false}
              animate={{
                scale: currentStep === step.id ? 1.1 : 1,
                backgroundColor:
                  currentStep > step.id
                    ? '#2563eb'
                    : currentStep === step.id
                    ? '#2563eb'
                    : '#e2e8f0',
              }}
              transition={{ duration: 0.3 }}
              className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-sm"
              style={{
                color: currentStep >= step.id ? '#fff' : '#94a3b8',
              }}
            >
              {currentStep > step.id ? (
                <Check size={18} strokeWidth={3} />
              ) : (
                step.id
              )}
            </motion.div>
            <div className="mt-2 text-center hidden sm:block">
              <p
                className={`text-xs font-semibold transition-colors duration-200 ${
                  currentStep >= step.id ? 'text-brand-600' : 'text-slate-400'
                }`}
              >
                {step.label}
              </p>
              <p className="text-xs text-slate-400">{step.sub}</p>
            </div>
          </div>

          {/* Connector line */}
          {index < steps.length - 1 && (
            <div className="flex-1 relative mx-3 -mt-6 sm:-mt-8">
              <div className="h-0.5 w-full bg-slate-200 rounded-full">
                <motion.div
                  initial={false}
                  animate={{ scaleX: currentStep > step.id ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  className="h-full bg-brand-500 rounded-full origin-left"
                />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
