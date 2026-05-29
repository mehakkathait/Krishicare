import React, { useState, useEffect } from 'react'
import { Menu, X, Sprout, ChevronDown } from 'lucide-react'
import {Link} from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/library', label: 'Pests & Diseases' },
  { to: '/about', label: 'About us' },
  { to: '/disease', label: 'Disease Solution' },
  { to: '/guidance', label: 'Guidance' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-green-100' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16 lg:h-18">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-green-600 flex items-center justify-center shadow-md group-hover:bg-green-700 transition-colors">
            <Sprout className="w-5 h-5 text-white" />
          </div>
          <span className="font-display text-xl font-700 text-green-800 tracking-tight">
            Krishi<span className="text-earth-500">Care</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm text-green-900 hover:text-green-700 transition"
            >
              {link.label}
            </Link>
          ))}
        </nav>

      {/* CTA */}
<div className="hidden md:flex items-center gap-4">
  <Link
    to="/login"
    className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
  >
    Login
  </Link>

  <Link
    to="/signup"
    className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
  >
    Signup
  </Link>
</div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-4 text-gray-700 hover:text-green-700 rounded-lg hover:bg-green-50"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>
    
     {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-green-100 px-6 py-4 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="block text-sm text-green-900 hover:text-green-700 transition"
            >
              {link.label}
            </Link>
          ))}

          <div className="pt-3 border-t border-green-100 space-y-2">
            <Link
              to="/login"
              className="block w-full text-center px-5 py-3 bg-green-600 text-white text-sm font-semibold rounded-xl"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="block w-full text-center px-5 py-3 bg-green-600 text-white text-sm font-semibold rounded-xl"
            >
              Signup
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
