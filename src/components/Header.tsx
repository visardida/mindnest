"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-warm-50/80 backdrop-blur-md border-b border-sage-100">
      <nav className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <a href="#" className="font-serif text-2xl font-medium text-sage-800">
          MindNest
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm text-sage-700 hover:text-sage-900 transition-colors">
            About
          </a>
          <a href="#sessions" className="text-sm text-sage-700 hover:text-sage-900 transition-colors">
            Sessions
          </a>
          <a href="#how-it-works" className="text-sm text-sage-700 hover:text-sage-900 transition-colors">
            How It Works
          </a>
          <a href="#faq" className="text-sm text-sage-700 hover:text-sage-900 transition-colors">
            FAQ
          </a>
          <a
            href="#join"
            className="rounded-full bg-sage-700 px-6 py-2.5 text-sm font-medium text-white hover:bg-sage-800 transition-colors"
          >
            Join a Session
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-sage-700"
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-warm-50 border-t border-sage-100 px-6 py-6 flex flex-col gap-4">
          <a href="#about" onClick={() => setMenuOpen(false)} className="text-sage-700 py-2">
            About
          </a>
          <a href="#sessions" onClick={() => setMenuOpen(false)} className="text-sage-700 py-2">
            Sessions
          </a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="text-sage-700 py-2">
            How It Works
          </a>
          <a href="#faq" onClick={() => setMenuOpen(false)} className="text-sage-700 py-2">
            FAQ
          </a>
          <a
            href="#join"
            onClick={() => setMenuOpen(false)}
            className="rounded-full bg-sage-700 px-6 py-2.5 text-sm font-medium text-white text-center"
          >
            Join a Session
          </a>
        </div>
      )}
    </header>
  );
}
