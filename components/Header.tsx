'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="text-3xl font-bold text-gray-900">Framezy</div>
          <span className="text-orange-400 font-semibold">📸</span>
        </Link>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-gray-900"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Desktop menu */}
        <div className="hidden md:flex gap-8 items-center">
          <Link href="#services" className="text-gray-900 hover:text-orange-400 transition-colors">
            Services
          </Link>
          <Link href="#products" className="text-gray-900 hover:text-orange-400 transition-colors">
            Products
          </Link>
          <Link href="#about" className="text-gray-900 hover:text-orange-400 transition-colors">
            About
          </Link>
          <Link href="/login" className="btn-secondary text-sm">
            Login
          </Link>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-lg md:hidden">
            <div className="flex flex-col gap-4 p-4">
              <Link href="#services" className="text-gray-900 hover:text-orange-400">
                Services
              </Link>
              <Link href="#products" className="text-gray-900 hover:text-orange-400">
                Products
              </Link>
              <Link href="#about" className="text-gray-900 hover:text-orange-400">
                About
              </Link>
              <Link href="/login" className="btn-secondary text-sm text-center">
                Login
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
