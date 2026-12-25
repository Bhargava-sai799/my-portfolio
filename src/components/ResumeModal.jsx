import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Download, ExternalLink } from 'lucide-react';
import { modalBackdropVariants, modalContainerVariants } from '../utils/animations';
import { useModalAccessibility } from '../utils/useModalAccessibility';

const RESUME_PDF_URL = '/VIR_Resume.pdf';
const RESUME_DOWNLOAD_NAME = 'VIR_Resume.pdf';

export default function ResumeModal({ isOpen, onClose }) {
  const modalRef = useModalAccessibility(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            variants={modalBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80"
          />

          {/* Modal Container */}
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            variants={modalContainerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative z-10 w-full max-w-4xl rounded-2xl glass-card border border-cyan-500/30 p-5 sm:p-6 shadow-2xl text-slate-900 dark:text-slate-100 max-h-[92vh] flex flex-col focus:outline-none"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-x-3 min-w-0">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-500/30 shrink-0">
                  <FileText className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                </div>
                <div className="min-w-0">
                  <h3
                    id="resume-modal-title"
                    className="text-base sm:text-lg font-bold font-mono-tech tracking-wide text-slate-900 dark:text-white truncate"
                  >
                    Resume — Bhargava Sai Tavva
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-mono-tech">
                    {RESUME_DOWNLOAD_NAME}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-1.5 shrink-0">
                <a
                  href={RESUME_PDF_URL}
                  download={RESUME_DOWNLOAD_NAME}
                  className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold text-xs font-mono-tech shadow-md shadow-cyan-500/20 inline-flex items-center space-x-1.5 transition-all"
                  title="Download Resume"
                  aria-label="Download resume PDF"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>

                <a
                  href={RESUME_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl glass-card text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                  title="Open in new tab"
                  aria-label="Open resume in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  onClick={onClose}
                  className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-slate-500/10 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* PDF Viewer */}
            <div className="flex-1 overflow-hidden py-3 flex flex-col gap-2">
              <div className="w-full h-[60vh] sm:h-[68vh] bg-slate-950/40 rounded-xl border border-slate-800/40 overflow-hidden">
                <iframe
                  src={RESUME_PDF_URL}
                  title="Bhargava Sai Tavva Resume"
                  className="w-full h-full border-0 bg-white rounded-lg"
                />
              </div>

              {/* Mobile-friendly PDF fallback controls (iOS Safari iframe workaround) */}
              <div className="flex sm:hidden items-center justify-center gap-2 pt-1">
                <a
                  href={RESUME_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-[11px] font-mono-tech font-semibold text-center inline-flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Full PDF</span>
                </a>
                <a
                  href={RESUME_PDF_URL}
                  download={RESUME_DOWNLOAD_NAME}
                  className="flex-1 py-2 px-3 rounded-lg glass-card text-slate-800 dark:text-slate-200 text-[11px] font-mono-tech font-semibold text-center inline-flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
