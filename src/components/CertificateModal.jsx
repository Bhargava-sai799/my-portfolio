import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Award,
  Download,
  CheckCircle2,
  ShieldCheck,
  Calendar,
  Hash,
  Layers,
  Info,
  BadgeCheck,
  ArrowLeft
} from 'lucide-react';
import { certificationsData } from '../data/portfolioData';
import { modalBackdropVariants, modalContainerVariants } from '../utils/animations';
import { useModalAccessibility } from '../utils/useModalAccessibility';

export default function CertificateModal({ cert, onClose, onSelectCertificate }) {
  const modalRef = useModalAccessibility(Boolean(cert), onClose);

  const { parentCert, childCerts } = useMemo(() => {
    if (!cert) return { parentCert: null, childCerts: [] };
    const parent = cert.parentId
      ? certificationsData.find((c) => c.id === cert.parentId) || null
      : null;
    const children = cert.id
      ? certificationsData.filter((c) => c.parentId === cert.id)
      : [];
    return { parentCert: parent, childCerts: children };
  }, [cert]);

  const hasFile = Boolean(cert?.file);
  const certAssetPath = hasFile ? encodeURI(cert.file) : null;
  const isPdf = hasFile && (cert.format === 'pdf' || cert.file.toLowerCase().endsWith('.pdf'));
  const canSwitchCert = typeof onSelectCertificate === 'function';

  return (
    <AnimatePresence>
      {cert && (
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
            aria-labelledby="cert-modal-title"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-start space-x-3 min-w-0">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3
                    id="cert-modal-title"
                    className="text-base sm:text-lg font-bold font-mono-tech text-slate-900 dark:text-white leading-snug"
                  >
                    {cert.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {cert.issuer && <span>Issuer: {cert.issuer}</span>}
                    {cert.category && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono-tech font-semibold bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20">
                        {cert.category}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-1.5 shrink-0">
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-xl glass-card text-[11px] font-mono-tech font-semibold text-emerald-700 dark:text-emerald-400 hover:border-emerald-400/50 transition-colors hidden sm:inline-flex items-center space-x-1"
                    title="Verify Credential"
                  >
                    <BadgeCheck className="w-3.5 h-3.5" />
                    <span>Verify</span>
                  </a>
                )}

                {hasFile && (
                  <>
                    <a
                      href={certAssetPath}
                      download={cert.file.split('/').pop() || 'certificate'}
                      className="p-2 rounded-xl glass-card text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                      title="Download Document"
                      aria-label="Download document"
                    >
                      <Download className="w-4 h-4" />
                    </a>

                    <a
                      href={certAssetPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl glass-card text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                      title="Open in new tab"
                      aria-label="Open document in new tab"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </>
                )}

                <button
                  onClick={onClose}
                  className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-slate-500/10 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3">
              {/* Viewer */}
              <div className="flex flex-col items-center justify-center bg-slate-950/40 rounded-xl border border-slate-800/40 min-h-[260px] overflow-hidden p-2 gap-2">
                {hasFile ? (
                  isPdf ? (
                    <>
                      <iframe
                        src={certAssetPath}
                        title={cert.title}
                        className="w-full h-[50vh] sm:h-[54vh] rounded-lg border-0 bg-white"
                      />
                      <div className="flex sm:hidden items-center justify-center gap-2 w-full pt-1">
                        <a
                          href={certAssetPath}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2 px-3 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-[11px] font-mono-tech font-semibold text-center inline-flex items-center justify-center gap-1.5"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Open PDF</span>
                        </a>
                        <a
                          href={certAssetPath}
                          download={cert.file.split('/').pop() || 'certificate.pdf'}
                          className="flex-1 py-2 px-3 rounded-lg glass-card text-slate-800 dark:text-slate-200 text-[11px] font-mono-tech font-semibold text-center inline-flex items-center justify-center gap-1.5"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download</span>
                        </a>
                      </div>
                    </>
                  ) : (
                    <img
                      src={certAssetPath}
                      alt={cert.title}
                      decoding="async"
                      className="max-h-[54vh] w-auto max-w-full object-contain rounded-lg shadow-lg"
                    />
                  )
                ) : (
                  <div className="text-center p-8 max-w-lg space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mx-auto flex items-center justify-center">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold font-mono-tech text-slate-900 dark:text-white">
                        Verified Technical Credential
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Candidate: <strong className="text-cyan-400">BHARGAVA SAI TAVVA</strong>
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 space-y-2 text-left">
                      <div className="flex items-center space-x-2 text-emerald-400 font-semibold">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Coursework / Technical Milestone Verified</span>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        Official verification document is pending candidate file upload.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Metadata Details */}
              {(cert.description ||
                cert.issueDate ||
                cert.duration ||
                cert.credentialId ||
                cert.score ||
                cert.tier ||
                cert.verificationNote) && (
                <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2.5 text-xs">
                  {cert.description && (
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      {cert.description}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px]">
                    {cert.issueDate && (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                        <Calendar className="w-3 h-3 text-cyan-600 dark:text-cyan-400" />
                        <span>{cert.issueDate}</span>
                      </span>
                    )}
                    {cert.duration && cert.duration !== cert.issueDate && (
                      <span className="px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        Duration: {cert.duration}
                      </span>
                    )}
                    {cert.credentialId && (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                        <Hash className="w-3 h-3 text-cyan-600 dark:text-cyan-400" />
                        <span>ID: {cert.credentialId}</span>
                      </span>
                    )}
                    {(cert.tier || cert.score) && (
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 font-semibold">
                        {[cert.tier, cert.score].filter(Boolean).join(' · ')}
                      </span>
                    )}
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sm:hidden inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 font-semibold"
                      >
                        <BadgeCheck className="w-3 h-3" />
                        <span>Verify Online</span>
                      </a>
                    )}
                  </div>

                  {cert.verificationNote && (
                    <div className="flex items-start space-x-2 text-[11px] text-amber-700 dark:text-amber-400/90 pt-1">
                      <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{cert.verificationNote}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Parent / Linked Documents Navigation */}
              {canSwitchCert && (parentCert || childCerts.length > 0) && (
                <div className="p-3.5 rounded-xl bg-cyan-500/5 border border-cyan-500/20 space-y-2">
                  {parentCert && (
                    <button
                      onClick={() => onSelectCertificate(parentCert)}
                      className="inline-flex items-center space-x-1.5 text-xs font-mono-tech font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back to {parentCert.title}</span>
                    </button>
                  )}

                  {childCerts.length > 0 && (
                    <div>
                      <p className="text-[11px] font-mono-tech text-slate-600 dark:text-slate-400 mb-2 flex items-center space-x-1.5">
                        <Layers className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                        <span>
                          {cert.id === 'cert-btja-pathway'
                            ? `Included Component Courses (${childCerts.length}):`
                            : `Supporting Documents (${childCerts.length}):`}
                        </span>
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {childCerts.map((child) => (
                          <button
                            key={child.id}
                            onClick={() => onSelectCertificate(child)}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-mono-tech glass-card border border-slate-300/60 dark:border-slate-700 hover:border-cyan-400 text-slate-800 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                          >
                            {child.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="text-center pt-2 border-t border-slate-200/60 dark:border-slate-800/60 text-[10px] text-slate-500 dark:text-slate-400 font-mono-tech truncate">
              {cert.status || (hasFile ? 'Verified Credential' : 'Pending Upload')}
              {hasFile ? ` · ${cert.file}` : ''}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
