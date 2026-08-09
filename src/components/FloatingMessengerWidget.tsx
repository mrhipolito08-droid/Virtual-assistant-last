import React, { useState } from 'react';
import { ProfileInfo } from '../types';
import { MessengerIcon } from './MessengerIcon';
import { X, MessageSquareText } from 'lucide-react';

interface FloatingMessengerWidgetProps {
  profile: ProfileInfo;
}

export const FloatingMessengerWidget: React.FC<FloatingMessengerWidgetProps> = ({ profile }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Helper to format proper URL
  const getMessengerHref = () => {
    if (profile.messengerUrl && profile.messengerUrl.trim()) {
      return profile.messengerUrl.startsWith('http') 
        ? profile.messengerUrl 
        : `https://${profile.messengerUrl}`;
    }
    if (profile.facebook && profile.facebook.trim()) {
      return profile.facebook.startsWith('http') 
        ? profile.facebook 
        : `https://${profile.facebook}`;
    }
    return "https://m.me/luis.enrico.hipolito.2025";
  };

  const getFacebookHref = () => {
    if (profile.facebook && profile.facebook.trim()) {
      return profile.facebook.startsWith('http') 
        ? profile.facebook 
        : `https://${profile.facebook}`;
    }
    return "https://facebook.com/luis.enrico.hipolito.2025";
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 pointer-events-auto">
      
      {/* Popover Bubble when open */}
      {isOpen && (
        <div className="bg-white/95 backdrop-blur-2xl p-5 rounded-3xl shadow-2xl border border-white/80 max-w-xs w-72 animate-in slide-in-from-bottom-5 duration-200 text-slate-900">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/30">
                <MessengerIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-slate-900 leading-tight">{profile.name}</div>
                <div className="text-[10px] text-emerald-600 font-bold flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Active on Messenger</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-600 my-3 leading-relaxed font-medium">
            Hi there! Need virtual assistant support? Click below to chat directly on Facebook Messenger.
          </p>

          <div className="space-y-2">
            <a
              href={getMessengerHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2 hover:scale-[1.02]"
            >
              <MessengerIcon className="w-4 h-4 text-white" />
              <span>Open Messenger Chat</span>
            </a>

            <a
              href={getFacebookHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-2xl transition-all text-center block"
            >
              View Facebook Profile
            </a>
          </div>
        </div>
      )}

      {/* Main Trigger Button */}
      <div className="flex items-center gap-2">
        {!isOpen && (
          <a
            href={getMessengerHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 bg-white/90 backdrop-blur-xl hover:bg-white text-slate-800 text-xs font-bold px-4 py-2.5 rounded-full shadow-xl border border-white/80 transition-all hover:scale-105 group"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Chat on Messenger</span>
          </a>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Messenger Chat"
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 text-white flex items-center justify-center shadow-xl shadow-blue-600/40 border-2 border-white/80 transition-all hover:scale-110 active:scale-95 relative group"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <>
              <MessengerIcon className="w-7 h-7 text-white group-hover:rotate-12 transition-transform" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white"></span>
              </span>
            </>
          )}
        </button>
      </div>

    </div>
  );
};
