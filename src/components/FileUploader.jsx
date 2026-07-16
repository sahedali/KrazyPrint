import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UploadCloud, FileText, Image, X, CheckCircle2, AlertCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { uploadFile } from '../services/api';

const ACCEPTED = {
  'application/pdf': ['.pdf'],
  'application/msword': ['.doc'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
};

const MAX_SIZE = 50 * 1024 * 1024; // 50MB

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function FileIcon({ type }) {
  if (type?.startsWith('image/')) return <Image size={28} className="text-violet-500" />;
  return <FileText size={28} className="text-brand-500" />;
}

export default function FileUploader({ onFileUploaded }) {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [preview, setPreview]           = useState(null);
  const [progress, setProgress]         = useState(0);
  const [uploading, setUploading]       = useState(false);
  const [error, setError]               = useState('');

  const handleUpload = useCallback(async (file) => {
    setUploading(true);
    setProgress(0);
    setError('');

    // Local preview
    if (file.type.startsWith('image/')) {
      setPreview(URL.createObjectURL(file));
    } else if (file.type === 'application/pdf') {
      setPreview('pdf');
    } else {
      setPreview('doc');
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await uploadFile(formData, (pct) => setProgress(pct));
      if (res.success) {
        const fileData = { ...res.data, localFile: file };
        setUploadedFile(fileData);
        onFileUploaded(fileData);
        toast.success('File uploaded successfully!');
      }
    } catch (err) {
      setError(err.message || 'Upload failed. Please try again.');
      toast.error(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  }, [onFileUploaded]);

  const onDrop = useCallback((accepted, rejected) => {
    if (rejected.length > 0) {
      const msg = rejected[0].errors[0]?.message || 'Invalid file.';
      setError(msg);
      toast.error(msg);
      return;
    }
    if (accepted.length > 0) handleUpload(accepted[0]);
  }, [handleUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED,
    maxSize: MAX_SIZE,
    multiple: false,
  });

  const clearFile = () => {
    setUploadedFile(null);
    setPreview(null);
    setProgress(0);
    setError('');
    onFileUploaded(null);
  };

  return (
    <div className="space-y-4">
      <AnimatePresence mode="wait">
        {!uploadedFile ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div
              {...getRootProps()}
              className={`drop-zone border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer
                transition-all duration-300 select-none
                ${isDragActive
                  ? 'drop-zone-active border-brand-500 bg-brand-50'
                  : 'border-slate-300 hover:border-brand-400 hover:bg-brand-50/40'
                }`}
            >
              <input {...getInputProps()} />
              <motion.div
                animate={{ y: isDragActive ? -6 : 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center gap-4"
              >
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center
                  ${isDragActive ? 'bg-brand-100' : 'bg-slate-100'} transition-colors duration-300`}>
                  <UploadCloud
                    size={38}
                    className={isDragActive ? 'text-brand-600' : 'text-slate-400'}
                    strokeWidth={1.5}
                  />
                </div>
                <div>
                  <p className="text-xl font-bold text-slate-700 mb-1">
                    {isDragActive ? 'Drop it here!' : 'Drag & drop your file'}
                  </p>
                  <p className="text-slate-400 text-sm">or</p>
                </div>
                <button
                  type="button"
                  className="btn-primary text-sm px-8 py-2.5"
                >
                  Browse Files
                </button>
                <div className="flex flex-wrap justify-center gap-2 mt-2">
                  {['PDF', 'DOC', 'DOCX', 'JPG', 'PNG'].map((ext) => (
                    <span key={ext} className="px-3 py-1 bg-slate-100 text-slate-500 text-xs font-medium rounded-full">
                      .{ext}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-400">Maximum file size: 50 MB</p>
              </motion.div>
            </div>

            {/* Upload Progress */}
            {uploading && (
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-sm text-slate-600">
                  <span className="font-medium">Uploading…</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-gradient-to-r from-brand-500 to-accent-500 rounded-full"
                    transition={{ duration: 0.2 }}
                  />
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-3 flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 rounded-xl p-3 text-sm"
              >
                <AlertCircle size={16} /> {error}
              </motion.div>
            )}
          </motion.div>
        ) : (
          /* ── Uploaded File Card ── */
          <motion.div
            key="file-card"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            className="card card-hover border-brand-200"
          >
            <div className="flex items-start gap-4">
              {/* Preview */}
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0 flex items-center justify-center border border-slate-200">
                {preview && preview.startsWith('blob:') ? (
                  <img src={preview} alt="preview" className="w-full h-full object-cover" />
                ) : (
                  <FileIcon type={uploadedFile.fileType} />
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle2 size={16} className="text-green-500 flex-shrink-0" />
                  <p className="font-semibold text-slate-800 truncate">{uploadedFile.fileName}</p>
                </div>
                <p className="text-sm text-slate-500">{formatBytes(uploadedFile.fileSize)}</p>
                <p className="text-xs text-slate-400 mt-1 capitalize">
                  {uploadedFile.fileType?.split('/')[1]?.toUpperCase() || 'File'} • Uploaded successfully
                </p>
                <div className="mt-3">
                  <span className="inline-flex items-center gap-1.5 text-xs bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full font-medium">
                    <CheckCircle2 size={12} /> Ready for printing
                  </span>
                </div>
              </div>

              {/* Remove */}
              <button
                onClick={clearFile}
                className="p-2 hover:bg-red-50 rounded-lg text-slate-400 hover:text-red-500 transition-colors flex-shrink-0"
                title="Remove file"
              >
                <X size={18} />
              </button>
            </div>

            {/* PDF preview embed */}
            {preview === 'pdf' && uploadedFile.fileUrl && (
              <div className="mt-4 border border-slate-200 rounded-xl overflow-hidden h-48 bg-slate-50 flex items-center justify-center">
                <p className="text-slate-400 text-sm flex items-center gap-2">
                  <FileText size={18} /> PDF preview available after render
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
