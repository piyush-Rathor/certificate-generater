'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Close mobile menu
    setIsOpen(false);
    
    // If already on home page, scroll to top instead of navigating
    if (pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 gap-3 sm:gap-4">
          {/* Logo - Link to home with scroll-to-top on home page */}
          <Link
            href="/"
            onClick={handleLogoClick}
            className="flex items-center gap-2 group hover:opacity-80 transition-opacity duration-200"
          >
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/#features"
              onClick={handleLinkClick}
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              Features
            </Link>
            <Link
              href="/#how-it-works"
              onClick={handleLinkClick}
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              How It Works
            </Link>
            <Link
              href="/generate"
              className="text-sm font-bold bg-linear-to-r from-blue-600 to-blue-700 text-white px-5 py-2 rounded-lg hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              Generate Free
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 bg-white/50 backdrop-blur-sm rounded-b-lg animate-in fade-in duration-200">
            <div className="flex flex-col gap-3 pt-4 px-2">
              <Link
                href="/#features"
                onClick={handleLinkClick}
                className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors duration-200 font-medium"
              >
                Features
              </Link>
              <Link
                href="/#how-it-works"
                onClick={handleLinkClick}
                className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors duration-200 font-medium"
              >
                How It Works
              </Link>
              <Link
                href="/generate"
                onClick={handleLinkClick}
                className="px-4 py-3 text-white bg-linear-to-r from-blue-600 to-blue-700 rounded-lg hover:shadow-lg transition-all duration-200 font-bold text-center block"
              >
                Generate Free
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
