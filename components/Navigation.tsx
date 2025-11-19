'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="w-full bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-16">
      {/* Logo/Brand */}
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">R</span>
        </div>
        <span className="font-semibold text-slate-900 text-lg hidden sm:inline">RetailPro</span>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-8">
        <Link href="/" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200 text-sm">
          Home
        </Link>
        <a href="#about" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200 text-sm">
          About
        </a>
        <a href="#portfolio" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200 text-sm">
          Portfolio
        </a>
        <a href="#solutions" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200 text-sm">
          Solutions
        </a>
        <a href="#contact" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200 text-sm">
          Contact
        </a>
      </div>

      {/* CTA Buttons - Desktop */}
      <div className="hidden md:flex items-center space-x-3">
        <button className="px-4 py-2 text-slate-700 font-medium hover:bg-slate-100 rounded-lg transition-colors duration-200 text-sm">
          Sign In
        </button>
        <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-medium rounded-lg hover:shadow-lg hover:from-blue-700 hover:to-teal-600 transition-all duration-200 text-sm">
          Get Started
        </button>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center space-x-2">
        <button className="inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors duration-200">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>

    {/* Mobile Navigation - Hidden by default, shown via template state */}
    <div className="hidden md:hidden pb-4 border-t border-slate-100">
      <div className="space-y-2 pt-4">
        <Link href="/" className="block px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg font-medium text-sm">
          Home
        </Link>
        <a href="#about" className="block px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg font-medium text-sm">
          About
        </a>
        <a href="#portfolio" className="block px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg font-medium text-sm">
          Portfolio
        </a>
        <a href="#solutions" className="block px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg font-medium text-sm">
          Solutions
        </a>
        <a href="#contact" className="block px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg font-medium text-sm">
          Contact
        </a>
        <div className="space-y-2 pt-2">
          <button className="w-full px-4 py-2 text-slate-700 font-medium hover:bg-slate-100 rounded-lg transition-colors duration-200 text-sm border border-slate-200">
            Sign In
          </button>
          <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-200 text-sm">
            Get Started
          </button>
        </div>
      </div>
    </div>
  </div>
</nav>
  );
}