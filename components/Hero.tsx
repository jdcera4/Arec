import React from 'react'

export default function Hero() {
  return (
    <section id="inicio" className="bg-gradient-to-br from-arec-red-600 to-arec-red-800 text-white section-padding pt-24">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Bienvenido a <span className="text-arec-red-200">AREC</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-arec-red-100 max-w-3xl mx-auto">
          Tu socio tecnológico de confianza. Creamos desarrollos a la medida y aplicaciones propias 
          que impulsan el crecimiento de tu negocio.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#productos" className="bg-white text-arec-red-600 hover:bg-arec-red-50 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
            Ver Productos
          </a>
          <a href="#contacto" className="border-2 border-white text-white hover:bg-white hover:text-arec-red-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
            Contactanos
          </a>
        </div>
      </div>
    </section>
  )
}