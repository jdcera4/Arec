'use client'

import React, { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-arec-red-600">AREC</h1>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#inicio" className="text-gray-700 hover:text-arec-red-600 transition-colors">
              Inicio
            </a>
            <a href="#informacion" className="text-gray-700 hover:text-arec-red-600 transition-colors">
              Información
            </a>
            <a href="#productos" className="text-gray-700 hover:text-arec-red-600 transition-colors">
              Productos
            </a>
            <a href="#contacto" className="text-gray-700 hover:text-arec-red-600 transition-colors">
              Contacto
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-arec-red-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a href="#inicio" className="block px-3 py-2 text-gray-700 hover:text-arec-red-600">
                Inicio
              </a>
              <a href="#informacion" className="block px-3 py-2 text-gray-700 hover:text-arec-red-600">
                Información
              </a>
              <a href="#productos" className="block px-3 py-2 text-gray-700 hover:text-arec-red-600">
                Productos
              </a>
              <a href="#contacto" className="block px-3 py-2 text-gray-700 hover:text-arec-red-600">
                Contacto
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}