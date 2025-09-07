'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Flower2, Waves, Wine } from 'lucide-react'

export default function SpecialFeatures() {
  const features = [
    {
      id: 1,
      title: 'Open Garden Wedding',
      description: 'Experience the magic of nature with our beautifully decorated outdoor garden wedding setup. Featuring white aisles, floral arches, and elegant seating arrangements under the open sky. Perfect for couples who dream of a romantic outdoor celebration surrounded by lush greenery and natural beauty.',
      image: '/features/garden-wedding.jpg',
      icon: Flower2,
      highlights: [
        'Natural outdoor setting',
        'Floral decorations included',
        'Weather backup arrangements',
        'Professional photography spots',
        'Guest capacity up to 800'
      ],
      cta: 'Plan Garden Wedding'
    },
    {
      id: 2,
      title: 'Poolside Wedding',
      description: 'Create unforgettable memories with our luxurious poolside wedding venue. Featuring floating wooden platforms, elegant lounge beds, and tropical surroundings. Perfect for intimate celebrations and couples who want a unique, romantic setting with water features and modern amenities.',
      image: '/features/poolside-wedding.jpg',
      icon: Waves,
      highlights: [
        'Luxury poolside setting',
        'Floating platform options',
        'Tropical atmosphere',
        'Intimate guest capacity',
        'Modern amenities included'
      ],
      cta: 'Book Poolside Venue'
    },
    {
      id: 3,
      title: 'Outdoor Open Bar',
      description: 'Elevate your celebration with our premium outdoor open bar service. Featuring expert bartenders, premium beverages, and sophisticated bar setups. Perfect for pre-wedding parties, receptions, and special celebrations. We offer tailored bar packages to suit your preferences and guest requirements.',
      image: '/features/open-bar.jpg',
      icon: Wine,
      highlights: [
        'Premium bar service',
        'Expert bartenders',
        'Customized drink menus',
        'Outdoor bar setups',
        'Flexible timing options'
      ],
      cta: 'Customize Bar Package'
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-playfair">
            Special Wedding Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our unique wedding features designed to make your special day 
            truly extraordinary and unforgettable.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="space-y-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Image */}
              <div className={`relative ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <div className="aspect-[4/3] bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
                    <div className="w-full h-full bg-[url('/features/placeholder.jpg')] bg-cover bg-center bg-no-repeat"></div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-6 right-6">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute -top-4 -left-4 w-8 h-8 bg-yellow-400 rounded-full animate-pulse"></div>
                  <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-pink-400 rounded-full animate-pulse delay-1000"></div>
                </div>
              </div>

              {/* Content */}
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <div className="space-y-4">
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-900 font-playfair">
                    {feature.title}
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Highlights */}
                <div className="space-y-3">
                  <h4 className="text-xl font-semibold text-gray-900">Key Features:</h4>
                  <ul className="space-y-2">
                    {feature.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                        <span className="text-gray-600">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-colors font-semibold text-lg flex items-center space-x-2 group"
                >
                  <span>{feature.cta}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Create Your Dream Wedding?
            </h3>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Let our expert wedding planners help you design the perfect celebration 
              with our special features and luxury amenities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-colors font-semibold text-lg">
                Schedule Consultation
              </button>
              <a
                href="tel:+917253000984"
                className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-purple-600 transition-colors font-semibold text-lg"
              >
                Call +91-7253000984
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
