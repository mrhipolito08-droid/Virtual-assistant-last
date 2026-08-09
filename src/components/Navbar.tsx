import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, PhoneCall, Sparkles, Settings2, ShieldCheck, Sun, Moon } from 'lucide-react';
import { ProfileInfo } from '../types';
import { MessengerIcon } from './MessengerIcon';

interface NavbarProps {
  profile: ProfileInfo;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenEditModal: () => void;
  onOpenBookingModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  profile, 
  isDarkMode, 
  onToggleDarkMode, 
  onOpenEditModal, 
  onOpenBookingModal 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'services', 'skills', 'tools', 'samples', 'calculator', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Skills', href: '#skills' },
    { name: 'Tools', href: '#tools' },
    { name: 'Work', href: '#samples' },
    { name: 'Rates', href: '#calculator' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/70 dark:bg-slate-900/80 backdrop-blur-xl border-b border-white/60 dark:border-slate-800 shadow-lg shadow-blue-900/5 py-3' 
        : 'bg-white/40 dark:bg-slate-900/50 backdrop-blur-lg border-b border-white/40 dark:border-slate-800/60 py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Brand Name */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform">
              {profile.name.charAt(0) || 'V'}
            </div>
            <div>
              <div className="font-extrabold text-slate-900 dark:text-white text-lg leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {profile.name}
              </div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                {profile.title}
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md p-1.5 rounded-full border border-white/80 dark:border-slate-700/60 shadow-xs">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-700/50'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Dark Mode / Light Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 text-slate-700 dark:text-amber-400 hover:text-blue-600 bg-white/60 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-700 backdrop-blur-md border border-white/80 dark:border-slate-700 rounded-xl shadow-xs transition-all flex items-center justify-center group"
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700 group-hover:-rotate-12 transition-transform" />
              )}
            </button>

            <a
              href={profile.messengerUrl || `https://${profile.facebook || 'facebook.com'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-blue-600 hover:text-blue-700 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/60 rounded-xl border border-blue-200 dark:border-blue-800 transition-all flex items-center justify-center"
              title="Chat on Messenger"
            >
              <MessengerIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </a>

            <button
              onClick={onOpenEditModal}
              title="Customize Profile Info"
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-white/60 dark:bg-slate-800/80 hover:bg-white/90 dark:hover:bg-slate-700 backdrop-blur-md border border-white/80 dark:border-slate-700 rounded-xl shadow-xs transition-all flex items-center gap-1.5"
            >
              <Settings2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Edit Details</span>
            </button>

            <button
              onClick={onOpenBookingModal}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/25 transition-all hover:scale-[1.02] flex items-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Call</span>
            </button>
          </div>

          {/* Mobile Actions & Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onToggleDarkMode}
              className="p-2 text-slate-700 dark:text-amber-400 bg-white/60 dark:bg-slate-800/80 backdrop-blur-md border border-white/80 dark:border-slate-700 rounded-xl text-xs flex items-center justify-center"
              title={isDarkMode ? "Light Mode" : "Dark Mode"}
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            <button
              onClick={onOpenEditModal}
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 bg-white/60 dark:bg-slate-800/80 backdrop-blur-md border border-white/80 dark:border-slate-700 rounded-xl text-xs flex items-center gap-1 sm:hidden"
            >
              <Settings2 className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:text-blue-600 hover:bg-white/60 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/90 dark:bg-slate-900/95 backdrop-blur-2xl border-b border-white/60 dark:border-slate-800 px-4 pt-3 pb-6 shadow-2xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors ${
                  activeSection === link.href.replace('#', '')
                    ? 'bg-blue-600 text-white font-bold shadow-md'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-white/60 dark:hover:bg-slate-800'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-white/40 dark:border-slate-800 flex flex-col gap-2">
            <button
              onClick={onToggleDarkMode}
              className="w-full py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold rounded-xl text-center text-sm border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2"
            >
              {isDarkMode ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>Switch to Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-700" />
                  <span>Switch to Dark Mode</span>
                </>
              )}
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBookingModal();
              }}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-center shadow-lg flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Discovery Call</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEditModal();
              }}
              className="w-full py-2.5 bg-white/70 dark:bg-slate-800/80 hover:bg-white text-slate-700 dark:text-slate-200 font-semibold rounded-xl text-center text-sm border border-white/80 dark:border-slate-700 flex items-center justify-center gap-2"
            >
              <Settings2 className="w-4 h-4" />
              <span>Customize Profile Information</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
