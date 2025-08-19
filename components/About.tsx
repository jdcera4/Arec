import React from 'react'

export default function About() {
  return (
    <section id="informacion" className="bg-gray-50 section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Sobre <span className="text-arec-red-600">AREC</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Somos una empresa de tecnología enfocada en brindar soluciones innovadoras
            y de alta calidad para impulsar el crecimiento de tu negocio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Nuestra Misión</h3>
            <p className="text-gray-600 mb-6">
              En AREC, nos dedicamos a transformar ideas en soluciones tecnológicas reales.
              Nuestro enfoque dual nos permite ofrecer tanto desarrollos personalizados para
              nuestros clientes como crear aplicaciones propias innovadoras.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-arec-red-600 rounded-full mt-2 mr-3"></div>
                <p className="text-gray-600">Desarrollos a la medida adaptados a tus necesidades específicas</p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-arec-red-600 rounded-full mt-2 mr-3"></div>
                <p className="text-gray-600">Aplicaciones propias con tecnología de vanguardia</p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-arec-red-600 rounded-full mt-2 mr-3"></div>
                <p className="text-gray-600">Soporte continuo y mantenimiento especializado</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">¿Por qué elegir AREC?</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-arec-red-600 mb-2">Experiencia</h4>
                <p className="text-gray-600">Equipo especializado con años de experiencia en desarrollo tecnológico.</p>
              </div>
              <div>
                <h4 className="font-semibold text-arec-red-600 mb-2">Innovación</h4>
                <p className="text-gray-600">Utilizamos las últimas tecnologías para crear soluciones modernas y eficientes.</p>
              </div>
              <div>
                <h4 className="font-semibold text-arec-red-600 mb-2">Compromiso</h4>
                <p className="text-gray-600">Nos comprometemos con el éxito de cada proyecto y la satisfacción del cliente.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}