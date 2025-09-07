'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Users, Home, Waves, MapPin } from 'lucide-react'

export default function HighlightsSection() {
  const venues = [
    {
      id: 1,
      title: 'Indoor Banquet',
      description: 'Elegant indoor halls with ornate golden decor, chandeliers, and grand stages for your special day.',
      image: '/venues/indoor-banquet.jpg',
      icon: Home,
      capacity: 'Up to 500 guests',
      features: ['Air Conditioning', 'Premium Sound System', 'Professional Lighting']
    },
    {
      id: 2,
      title: 'Outdoor Lawn',
      description: 'Beautiful outdoor celebrations with fireworks, purple lighting, and natural surroundings.',
      image: '/venues/outdoor-lawn.jpg',
      icon: MapPin,
      capacity: 'Up to 1000 guests',
      features: ['Natural Scenery', 'Fireworks Display', 'Open Air Experience']
    },
    {
      id: 3,
      title: 'Poolside Wedding',
      description: 'Romantic poolside settings with floating platforms, lounge beds, and tropical vibes.',
      image: '/venues/poolside.jpg',
      icon: Waves,
      capacity: 'Up to 300 guests',
      features: ['Pool Access', 'Tropical Setting', 'Intimate Atmosphere']
    },
    {
      id: 4,
      title: 'Destination Wedding',
      description: 'Complete destination wedding packages with luxury accommodation and comprehensive services.',
      image: '/venues/destination.jpg',
      icon: Users,
      capacity: 'Up to 2000 guests',
      features: ['Full Service', 'Luxury Rooms', 'Complete Planning']
    }
  ]

  return (
    <section id="weddings" className="py-20 bg-gray-50">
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
            The Unforgettable Experience Awaits
          </h2>
          <p className="text-xl text-gray-600 mb-4">Anantum Gateway Resorts</p>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto">
            Choose from our exquisite collection of wedding venues, each designed to create 
            magical moments that will be cherished forever.
          </p>
        </motion.div>

        {/* Venue Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {venues.map((venue, index) => (
            <motion.div
              key={venue.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
                  <div className="w-full h-full bg-[url('/venues/placeholder.jpg')] bg-cover bg-center bg-no-repeat group-hover:scale-110 transition-transform duration-500"></div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Icon */}
                <div className="absolute top-4 right-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <venue.icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Capacity Badge */}
                <div className="absolute bottom-4 left-4">
                  <span className="bg-white/90 text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                    {venue.capacity}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {venue.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {venue.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {venue.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center space-x-2 group">
                  <span>View More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Plan Your Dream Wedding?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Let our expert team help you create the perfect celebration
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-full hover:bg-gray-100 transition-colors font-semibold">
                Get Free Consultation
              </button>
              <a
                href="tel:+917253000984"
                className="border-2 border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-blue-600 transition-colors font-semibold"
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
