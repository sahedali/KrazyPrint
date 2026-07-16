import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, RefreshCw, Eye, ChevronDown,
  Clock, Printer, CheckCircle2, AlertCircle, IndianRupee,
  FileText, Filter,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { getAllJobs, updateJobStatus } from '../services/api';

const STATUS_CONFIG = {
  pending:   { label: 'Pending',   badge: 'badge-pending',   icon: Clock,        next: 'printing' },
  printing:  { label: 'Printing',  badge: 'badge-printing',  icon: Printer,      next: 'completed' },
  completed: { label: 'Completed', badge: 'badge-completed', icon: CheckCircle2, next: null },
};

function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  const Icon = cfg.icon;
  return (
    <span className={`badge ${cfg.badge}`}>
      <Icon size={11} /> {cfg.label}
    </span>
  );
}

function JobRow({ job, onStatusChange }) {
  const [updating, setUpdating] = useState(false);
  const cfg = STATUS_CONFIG[job.status] || STATUS_CONFIG.pending;

  const handleAdvance = async () => {
    if (!cfg.next) return;
    setUpdating(true);
    try {
      await updateJobStatus(job.id, cfg.next);
      onStatusChange(job.id, cfg.next);
      toast.success(`Job #${job.id} moved to ${cfg.next}`);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <motion.tr
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="border-b border-slate-100 hover:bg-slate-50/60 transition-colors"
    >
      <td className="px-4 py-3">
        <span className="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">#{job.id}</span>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
            <FileText size={14} className="text-slate-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-800 max-w-[160px] truncate">{job.file_name}</p>
            <p className="text-xs text-slate-400">{job.pages} pages · {job.copies} cop{job.copies > 1 ? 'ies' : 'y'}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3 text-xs text-slate-600">
        <div className="space-y-0.5">
          <p>{job.paper_size} · {job.paper_type}</p>
          <p className="text-slate-400">{job.print_type}</p>
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-1 font-semibold text-slate-800">
          <IndianRupee size={13} />
          {Number(job.total_price).toFixed(2)}
        </div>
      </td>
      <td className="px-4 py-3">
        <StatusBadge status={job.status} />
      </td>
      <td className="px-4 py-3 text-xs text-slate-400">
        {new Date(job.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
      </td>
      <td className="px-4 py-3">
        {cfg.next ? (
          <button
            onClick={handleAdvance}
            disabled={updating}
            className="text-xs font-semibold px-3 py-1.5 bg-brand-50 text-brand-600 border border-brand-200 rounded-lg hover:bg-brand-100 transition-colors disabled:opacity-50"
          >
            {updating ? '...' : `→ ${STATUS_CONFIG[cfg.next]?.label}`}
          </button>
        ) : (
          <span className="text-xs text-slate-400">Done</span>
        )}
      </td>
    </motion.tr>
  );
}

export default function AdminPanel() {
  const [jobs, setJobs]         = useState([]);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState('all');
  const [error, setError]       = useState('');

  const loadJobs = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getAllJobs();
      setJobs(res.data || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadJobs(); }, []);

  const handleStatusChange = (id, newStatus) => {
    setJobs((prev) => prev.map((j) => j.id === id ? { ...j, status: newStatus } : j));
  };

  const filtered = filter === 'all' ? jobs : jobs.filter((j) => j.status === filter);

  const stats = {
    total:     jobs.length,
    pending:   jobs.filter((j) => j.status === 'pending').length,
    printing:  jobs.filter((j) => j.status === 'printing').length,
    completed: jobs.filter((j) => j.status === 'completed').length,
    revenue:   jobs.reduce((acc, j) => acc + Number(j.total_price || 0), 0),
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Orders',  value: stats.total,              color: 'brand',  icon: LayoutDashboard },
          { label: 'Pending',       value: stats.pending,            color: 'amber',  icon: Clock },
          { label: 'Printing',      value: stats.printing,           color: 'blue',   icon: Printer },
          { label: 'Revenue',       value: `₹${stats.revenue.toFixed(0)}`, color: 'green', icon: IndianRupee },
        ].map((s) => (
          <div key={s.label} className="card py-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-${s.color}-50 border border-${s.color}-100 flex items-center justify-center`}>
                <s.icon size={18} className={`text-${s.color}-600`} />
              </div>
              <div>
                <p className="text-2xl font-extrabold text-slate-800">{s.value}</p>
                <p className="text-xs text-slate-400">{s.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-800 flex items-center gap-2">
            <LayoutDashboard size={18} className="text-brand-500" /> Print Jobs
          </h2>
          <div className="flex items-center gap-3">
            {/* Filter */}
            <div className="relative">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 pr-7 bg-white text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-300 appearance-none cursor-pointer"
              >
                <option value="all">All Jobs</option>
                <option value="pending">Pending</option>
                <option value="printing">Printing</option>
                <option value="completed">Completed</option>
              </select>
              <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
            <button
              onClick={loadJobs}
              disabled={loading}
              className="btn-ghost text-xs flex items-center gap-1.5 py-1.5"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
              Refresh
            </button>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-red-600 bg-red-50 px-6 py-3 text-sm border-b border-red-100">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {['ID', 'File', 'Config', 'Price', 'Status', 'Date', 'Action'].map((h) => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array.from({ length: 4 }).map((_, i) => (
                    <tr key={i} className="border-b border-slate-100">
                      {Array.from({ length: 7 }).map((_, j) => (
                        <td key={j} className="px-4 py-3">
                          <div className="shimmer h-4 rounded-md" />
                        </td>
                      ))}
                    </tr>
                  ))
                : filtered.length === 0
                ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-12 text-center text-slate-400 text-sm">
                        No print jobs found.
                      </td>
                    </tr>
                  )
                : filtered.map((job) => (
                    <JobRow key={job.id} job={job} onStatusChange={handleStatusChange} />
                  ))
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
