'use client'

import { useState } from 'react'

interface Service {
  id: number
  title: string
  description: string
  icon: string
  features: string[]
  color: string
}

const services: Service[] = [
  {
    id: 1,
    title: 'Event Photography',
    description: 'Capture every precious moment at your special events with our professional photographers.',
    icon: '📷',
    features: [
      'Wedding Photography',
      'Corporate Events',
      'Birthday Celebrations',
      'Family Portraits',
    ],
    color: 'bg-blue-100',
  },
  {
    id: 2,
    title: 'Picture Restoration',
    description: 'Bring your old and damaged photographs back to life with our advanced restoration services.',
    icon: '✨',
    features: [
      'Damage Repair',
      'Color Restoration',
      'Fading Correction',
      'High-Resolution Scanning',
    ],
    color: 'bg-purple-100',
  },
  {
    id: 3,
    title: 'Printing Services',
    description: 'High-quality prints that preserve the beauty of your memories on premium materials.',
    icon: '🖼️',
    features: [
      'Canvas Printing',
      'Metal Prints',
      'Glossy/Matte Finishes',
      'Custom Sizes',
    ],
    color: 'bg-yellow-100',
  },
]

export default function ServicesSection() {
  const [activeService, setActiveService] = useState<number | null>(null)

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive solutions for preserving your most cherished memories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="relative group cursor-pointer"
              onMouseEnter={() => setActiveService(service.id)}
              onMouseLeave={() => setActiveService(null)}
              onClick={() => setActiveService(activeService === service.id ? null : service.id)}
            >
              <div className={`${service.color} p-8 rounded-lg transition-all duration-300 h-full ${
                activeService === service.id ? 'shadow-xl scale-105' : 'shadow-lg'
              }`}>
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>

                {activeService === service.id && (
                  <div className="animate-in fade-in duration-300">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm">
                          <span className="text-orange-400">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">
            Ready to get started? Our team is here to help bring your vision to life.
          </p>
          <button className="btn-primary">
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  )
}
