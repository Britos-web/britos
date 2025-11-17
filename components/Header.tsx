'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

      return (
        <header className="sticky top-0 z-50 bg-[#fdfdfd] border-b-2 border-[#1a1a1a]">
      <div className="page-width">
        <div className="flex items-center justify-between py-5">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="block">
              <img 
                src="/images/logos/logo_white.jpeg" 
                alt="Britos" 
                className="h-8 md:h-10 w-auto"
              />
            </Link>
          </div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center space-x-8">
                <a href="#flavors" className="text-sm hover:opacity-60 transition-opacity">
                  Flavors
                </a>
                <a href="#difference" className="text-sm hover:opacity-60 transition-opacity">
                  Our Difference
                </a>
                <a href="#values" className="text-sm hover:opacity-60 transition-opacity">
                  Values
                </a>
                <a href="#contact" className="text-sm hover:opacity-60 transition-opacity">
                  Contact
                </a>
              </nav>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
              <div className="md:hidden py-5 border-t-2 border-[#1a1a1a]">
                <nav className="flex flex-col space-y-4">
                  <a href="#flavors" className="text-sm hover:opacity-60 transition-opacity" onClick={() => setIsMenuOpen(false)}>
                    Flavors
                  </a>
                  <a href="#difference" className="text-sm hover:opacity-60 transition-opacity" onClick={() => setIsMenuOpen(false)}>
                    Our Difference
                  </a>
                  <a href="#values" className="text-sm hover:opacity-60 transition-opacity" onClick={() => setIsMenuOpen(false)}>
                    Values
                  </a>
                  <a href="#contact" className="text-sm hover:opacity-60 transition-opacity" onClick={() => setIsMenuOpen(false)}>
                    Contact
                  </a>
                </nav>
              </div>
            )}
      </div>
    </header>
  )
}

