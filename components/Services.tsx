import React from 'react'

export default function Services() {
  const services = [
    {
      title: "Desarrollos a la Medida",
      description: "Creamos soluciones personalizadas que se adaptan perfectamente a las necesidades específicas de tu negocio.",
      features: ["Análisis de requerimientos", "Desarrollo personalizado", "Integración con sistemas existentes", "Soporte técnico"]
    },
    {
      title: "Aplicaciones Web",
      description: "Desarrollamos aplicaciones web modernas, responsivas y optimizadas para brindar la mejor experiencia de usuario.",
      features: ["Diseño responsivo", "Tecnologías modernas", "Optimización SEO", "Panel de administración"]
    },
    {
      title: "Aplicaciones Móviles",
      description: "Creamos apps nativas e híbridas para iOS y Android que conectan tu negocio con tus clientes.",
      features: ["iOS y Android", "Diseño intuitivo", "Notificaciones push", "Integración con APIs"]
    },
    {
      title: "Consultoría Tecnológica",
      description: "Te asesoramos en la elección de las mejores tecnologías y estrategias para tu proyecto.",
      features: ["Análisis técnico", "Arquitectura de software", "Mejores prácticas", "Roadmap tecnológico"]
    }
  ]

  return (
    <section id="productos" className="bg-white section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nuestros <span className="text-arec-red-600">Productos</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos una amplia gama de servicios tecnológicos diseñados para 
            impulsar el crecimiento y la innovación en tu empresa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-lg hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <svg className="w-5 h-5 text-arec-red-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#contacto" className="btn-primary">
            Solicitar Cotización
          </a>
        </div>
      </div>
    </section>
  )
}