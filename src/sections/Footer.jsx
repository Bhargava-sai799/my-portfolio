import React from 'react';
import { ArrowUp } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { personalDetails } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, CodechefIcon, LeetcodeIcon, InstagramIcon } from '../components/SocialIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSocialLink = (url, label, icon) => {
    const isPending = !url || url.includes('PENDING') || url === '#';
    return (
      <a
        key={label}
        href={isPending ? '#' : url}
        target={isPending ? '_self' : '_blank'}
        rel={isPending ? undefined : 'noopener noreferrer'}
        onClick={isPending ? (e) => e.preventDefault() : undefined}
        title={isPending ? `${label} profile link pending update` : `${label} Profile`}
        aria-label={`${label} Profile`}
        className={`p-2.5 rounded-xl glass-card text-slate-700 dark:text-slate-300 hover:text-cyan-400 transition-colors flex items-center justify-center ${
          isPending ? 'opacity-65 cursor-default' : ''
        }`}
      >
        {icon}
      </a>
    );
  };

  return (
    <footer className="relative border-t border-slate-200 dark:border-slate-800/80 bg-slate-900/5 dark:bg-slate-950/40 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand & Tagline */}
          <div className="flex items-center space-x-3 text-center md:text-left">
            <div className="shrink-0 drop-shadow-[0_0_10px_rgba(34,211,238,0.2)]">
              <BrandLogo className="w-10 h-10" />
            </div>
            <div>
              <p className="font-extrabold text-base font-mono-tech tracking-wider text-slate-900 dark:text-white">
                {personalDetails.fullName}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-tech">
                {personalDetails.title} • {personalDetails.college}
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-3">
            {renderSocialLink(personalDetails.socials.github, 'GitHub', <GithubIcon className="w-4 h-4" />)}
            {renderSocialLink(personalDetails.socials.linkedin, 'LinkedIn', <LinkedinIcon className="w-4 h-4" />)}
            {renderSocialLink(personalDetails.socials.codechef, 'CodeChef', <CodechefIcon className="w-4 h-4" />)}
            {renderSocialLink(personalDetails.socials.leetcode, 'LeetCode', <LeetcodeIcon className="w-4 h-4" />)}
            {renderSocialLink(personalDetails.socials.instagram, 'Instagram', <InstagramIcon className="w-4 h-4" />)}
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="p-3 rounded-xl glass-card text-slate-700 dark:text-slate-300 hover:text-cyan-400 hover:border-cyan-400 transition-all group flex items-center justify-center"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs font-mono-tech text-slate-500 dark:text-slate-400 gap-3">
          <p>"Committed to excellence in Cyber Security, Software Engineering, and Algorithmic Problem Solving."</p>
          <p>© 2026 Bhargava Sai Tavva. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
