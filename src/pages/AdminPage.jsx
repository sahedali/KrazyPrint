import { motion } from 'framer-motion';
import { LayoutDashboard } from 'lucide-react';
import AdminPanel from '../components/AdminPanel';

export default function AdminPage() {
  return (
    <div className="min-h-screen gradient-bg pb-16">
      <div className="max-w-7xl mx-auto px-4 pt-8">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center">
              <LayoutDashboard size={18} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
          </div>
          <p className="text-slate-500 ml-12">Manage all print jobs and update their status</p>
        </motion.div>

        <AdminPanel />
      </div>
    </div>
  );
}
