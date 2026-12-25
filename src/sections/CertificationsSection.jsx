import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Filter,
  FileText,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Calendar,
  Search,
  Layers,
  X
} from 'lucide-react';
import { certificationsData, certificationCategories } from '../data/portfolioData';
import { fadeInUpVariants, cardRevealVariants } from '../utils/animations';

const typeFilters = [
  { id: 'all', label: 'All Types' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'badges', label: 'Badges' }
];

function formatTypeLabel(type) {
  switch (type) {
    case 'course completion':
      return 'Course';
    case 'participation':
      return 'Participation';
    case 'internship':
      return 'Internship';
    case 'badge':
      return 'Badge';
    case 'recognition':
      return 'Recognition';
    default:
      return type || 'Credential';
  }
}

export default function CertificationsSection({ onViewCertificate }) {
  const [activeCategoryId, setActiveCategoryId] = useState('all');
  const [activeTypeFilter, setActiveTypeFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts = { all: certificationsData.length };
    for (const cert of certificationsData) {
      counts[cert.categoryId] = (counts[cert.categoryId] || 0) + 1;
    }
    return counts;
  }, []);

  const childCounts = useMemo(() => {
    const counts = {};
    for (const cert of certificationsData) {
      if (cert.parentId) {
        counts[cert.parentId] = (counts[cert.parentId] || 0) + 1;
      }
    }
    return counts;
  }, []);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const isBrowsingAllFeatured =
    activeCategoryId === 'all' && activeTypeFilter === 'all' && !trimmedQuery && !showAll;

  const matchingCerts = useMemo(() => {
    return certificationsData.filter((cert) => {
      if (activeCategoryId !== 'all' && cert.categoryId !== activeCategoryId) {
        return false;
      }
      if (activeTypeFilter === 'badges' && cert.type !== 'badge') {
        return false;
      }
      if (activeTypeFilter === 'certificates' && cert.type === 'badge') {
        return false;
      }
      if (trimmedQuery) {
        const haystack = [
          cert.title,
          cert.issuer,
          cert.category,
          cert.description,
          cert.credentialId,
          ...(cert.tags || [])
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(trimmedQuery)) {
          return false;
        }
      }
      return true;
    });
  }, [activeCategoryId, activeTypeFilter, trimmedQuery]);

  const displayedCerts = isBrowsingAllFeatured
    ? matchingCerts.filter((c) => c.featured)
    : matchingCerts;

  const hiddenCount = matchingCerts.length - displayedCerts.length;
  const activeCategoryObj = certificationCategories.find((c) => c.id === activeCategoryId);

  return (
    <section id="certifications" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeInUpVariants}
          className="flex flex-col items-center mb-10 text-center"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-card border border-cyan-500/30 text-xs font-mono-tech text-cyan-600 dark:text-cyan-400 mb-3">
            <Award className="w-4 h-4" />
            <span>VERIFIED CREDENTIALS ({certificationsData.length})</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-mono-tech tracking-tight text-slate-900 dark:text-white uppercase">
            CERTIFICATIONS
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-3"></div>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <span className="text-xs font-mono-tech text-slate-400 mr-1 flex items-center space-x-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Category:</span>
          </span>
          {certificationCategories.map((category) => {
            const count = categoryCounts[category.id] || 0;
            const isActive = activeCategoryId === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategoryId(category.id)}
                title={category.fullName}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold font-mono-tech transition-all inline-flex items-center space-x-1.5 ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white shadow-md shadow-cyan-500/20'
                    : 'glass-card text-slate-700 dark:text-slate-300 hover:border-cyan-400'
                }`}
              >
                <span>{category.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200/70 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Type Toggle Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-4xl mx-auto mb-8">
          <div className="relative w-full sm:max-w-sm">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, issuer, skill, ID..."
              aria-label="Search certifications"
              className="w-full pl-9 pr-8 py-2 rounded-xl glass-card border border-slate-200 dark:border-slate-800 focus:border-cyan-400 focus:outline-none text-xs font-mono-tech text-slate-900 dark:text-white placeholder:text-slate-400 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-400 transition-colors"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {typeFilters.map((tf) => (
              <button
                key={tf.id}
                onClick={() => setActiveTypeFilter(tf.id)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono-tech font-semibold transition-all ${
                  activeTypeFilter === tf.id
                    ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border border-cyan-500/40'
                    : 'glass-card text-slate-500 dark:text-slate-400 hover:border-cyan-500/30'
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>
        </div>

        {/* Status Summary Line */}
        <div className="text-center mb-6 text-[11px] font-mono-tech text-slate-500 dark:text-slate-400">
          {isBrowsingAllFeatured ? (
            <span>
              Showing <strong className="text-cyan-700 dark:text-cyan-400">{displayedCerts.length}</strong> featured highlights across all {certificationCategories.length - 1} categories — select any category or click below to view all {certificationsData.length}.
            </span>
          ) : (
            <span>
              Showing <strong className="text-cyan-600 dark:text-cyan-400">{displayedCerts.length}</strong>
              {activeCategoryId !== 'all' && activeCategoryObj
                ? ` in ${activeCategoryObj.fullName}`
                : ` of ${certificationsData.length} credentials`}
            </span>
          )}
        </div>

        {/* Certificate Cards Grid */}
        {displayedCerts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {displayedCerts.map((cert) => {
                const linkedCount = childCounts[cert.id] || 0;
                const isBadge = cert.type === 'badge';

                return (
                  <motion.div
                    key={cert.id}
                    variants={cardRevealVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, y: 8 }}
                    whileHover={{ y: -3 }}
                    className="glass-card rounded-2xl p-6 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 transition-all flex flex-col justify-between group shadow-md"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                          {certificationCategories.find((c) => c.id === cert.categoryId)?.label || cert.category}
                        </span>
                        <div className="flex items-center space-x-1.5 shrink-0">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[9px] font-mono-tech font-semibold uppercase tracking-wide border ${
                              isBadge
                                ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/25'
                                : 'bg-slate-200/60 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border-slate-300/60 dark:border-slate-700/60'
                            }`}
                          >
                            {formatTypeLabel(cert.type)}
                          </span>
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        </div>
                      </div>

                      <h3 className="text-base font-bold font-mono-tech text-slate-900 dark:text-white group-hover:text-cyan-400 transition-colors leading-snug">
                        {cert.title}
                      </h3>

                      {cert.issuer && (
                        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono-tech">
                          {cert.issuer}
                        </p>
                      )}

                      {/* Optional Metadata Row */}
                      {(cert.issueDate || cert.tier || cert.score || linkedCount > 0) && (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[10px] font-mono-tech">
                          {cert.issueDate && (
                            <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                              <Calendar className="w-2.5 h-2.5 text-cyan-400" />
                              <span>{cert.issueDate}</span>
                            </span>
                          )}
                          {(cert.tier || cert.score) && (
                            <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 font-semibold">
                              {[cert.tier, cert.score].filter(Boolean).join(' · ')}
                            </span>
                          )}
                          {linkedCount > 0 && (
                            <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/25 font-semibold">
                              <Layers className="w-2.5 h-2.5" />
                              <span>
                                {cert.id === 'cert-btja-pathway'
                                  ? `${linkedCount} courses`
                                  : `${linkedCount} supporting docs`}
                              </span>
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-200/60 dark:border-slate-800/60">
                      <button
                        onClick={() => onViewCertificate(cert)}
                        className="w-full py-2 rounded-xl glass-card hover:bg-cyan-500/10 hover:border-cyan-400 text-xs font-mono-tech font-semibold text-slate-900 dark:text-white flex items-center justify-center space-x-2 transition-all"
                      >
                        <FileText className="w-3.5 h-3.5 text-cyan-400" />
                        <span>View Credential</span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-12 glass-card rounded-2xl border border-slate-200 dark:border-slate-800">
            <p className="text-sm font-mono-tech text-slate-500 dark:text-slate-400">
              No credentials match your current filters.
            </p>
            <button
              onClick={() => {
                setActiveCategoryId('all');
                setActiveTypeFilter('all');
                setSearchQuery('');
              }}
              className="mt-3 px-4 py-1.5 rounded-xl text-xs font-mono-tech font-semibold text-cyan-600 dark:text-cyan-400 glass-card hover:border-cyan-400 transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* View All Credentials Toggle (when browsing featured All view) */}
        {isBrowsingAllFeatured && hiddenCount > 0 && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setShowAll(true)}
              className="px-6 py-3 rounded-xl glass-card border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 hover:border-cyan-400 font-semibold font-mono-tech text-xs tracking-wider inline-flex items-center space-x-2 shadow-md hover:shadow-cyan-500/20 transition-all"
            >
              <span>View All Credentials ({hiddenCount} Additional)</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}

        {activeCategoryId === 'all' && activeTypeFilter === 'all' && !trimmedQuery && showAll && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setShowAll(false)}
              className="px-6 py-3 rounded-xl glass-card text-slate-500 hover:text-slate-300 font-semibold font-mono-tech text-xs tracking-wider inline-flex items-center space-x-2 transition-all"
            >
              <span>Show Featured Only</span>
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
