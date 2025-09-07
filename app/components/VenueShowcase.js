'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function VenueShowcase() {
  const [selectedImage, setSelectedImage] = useState(null)

  const venues = [
    {
      id: 1,
      title: 'Grand Indoor Banquet Hall',
      description: 'Elegant indoor banquet hall with purple lighting, round tables, and a magnificent stage for your special celebration.',
      image: '/venues/banquet-hall.jpg',
      type: 'Indoor',
      capacity: '500 guests'
    },
    {
      id: 2,
      title: 'Outdoor Garden Wedding',
      description: 'Beautiful outdoor wedding setup with white aisle, pink and purple floral arrangements, and decorated archway under clear blue sky.',
      image: '/venues/garden-wedding.jpg',
      type: 'Outdoor',
      capacity: '800 guests'
    },
    {
      id: 3,
      title: 'Romantic Gazebo Setting',
      description: 'White, floral-decorated gazebo or mandap setup outdoors, surrounded by greenery and natural beauty.',
      image: '/venues/gazebo.jpg',
      type: 'Outdoor',
      capacity: '200 guests'
    },
    {
      id: 4,
      title: 'Luxury Poolside Area',
      description: 'Modern poolside area with wooden deck, lounge chairs, and lush green surroundings for intimate celebrations.',
      image: '/venues/poolside-luxury.jpg',
      type: 'Poolside',
      capacity: '150 guests'
    },
    {
      id: 5,
      title: 'Grand Reception Hall',
      description: 'Spacious reception hall with modern amenities, perfect for large gatherings and celebrations.',
      image: '/venues/reception-hall.jpg',
      type: 'Indoor',
      capacity: '600 guests'
    },
    {
      id: 6,
      title: 'Tropical Garden Venue',
      description: 'Tropical garden setting with natural beauty, perfect for destination weddings and outdoor celebrations.',
      image: '/venues/tropical-garden.jpg',
      type: 'Outdoor',
      capacity: '400 guests'
    }
  ]

  const openLightbox = (venue) => {
    setSelectedImage(venue)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  return (
    <section id="venues" className="py-20 bg-white">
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
            Grand Weddings Meet Unparalleled Hospitality
          </h2>
          <p className="text-2xl text-blue-600 font-semibold mb-4">
            + 112 Rooms Ready to Host Your Dream Celebration
          </p>
          <p className="text-xl text-gray-600 mb-4">Our Luxury Venues</p>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto">
            Discover our stunning collection of wedding venues, each designed to provide 
            the perfect backdrop for your special day. From intimate garden settings to 
            grand banquet halls, we have the perfect space for your celebration.
          </p>
        </motion.div>

        {/* Image Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {venues.map((venue, index) => (
            <motion.div
              key={venue.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              onClick={() => openLightbox(venue)}
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
                  <div className="w-full h-full bg-[url('/venues/placeholder.jpg')] bg-cover bg-center bg-no-repeat group-hover:scale-110 transition-transform duration-500"></div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Overlay Content */}
                <div className="absolute inset-0 flex items-end p-6">
                  <div className="text-white">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                        {venue.type}
                      </span>
                      <span className="bg-blue-500/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                        {venue.capacity}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-blue-300 transition-colors">
                      {venue.title}
                    </h3>
                    <p className="text-sm opacity-90 line-clamp-2">
                      {venue.description}
                    </p>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                    <ChevronRight className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white text-center"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-8">
            Why Choose Anantum Gateway Resorts?
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-yellow-400">112+</div>
              <div className="text-lg font-semibold">Luxury Rooms</div>
              <div className="text-sm opacity-90">Ready to accommodate your guests</div>
            </div>
            
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-yellow-400">6+</div>
              <div className="text-lg font-semibold">Wedding Venues</div>
              <div className="text-sm opacity-90">Indoor and outdoor options</div>
            </div>
            
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-yellow-400">500+</div>
              <div className="text-lg font-semibold">Happy Couples</div>
              <div className="text-sm opacity-90">Successfully celebrated their weddings</div>
            </div>
            
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-yellow-400">24/7</div>
              <div className="text-lg font-semibold">Support</div>
              <div className="text-sm opacity-90">Dedicated wedding planning team</div>
            </div>
          </div>
        </motion.div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>

              {/* Image */}
              <div className="relative h-96 md:h-[500px]">
                <div className="w-full h-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
                  <div className="w-full h-full bg-[url('/venues/placeholder.jpg')] bg-cover bg-center bg-no-repeat"></div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                    {selectedImage.type}
                  </span>
                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-medium">
                    {selectedImage.capacity}
                  </span>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  {selectedImage.title}
                </h3>
                
                <p className="text-lg text-gray-600 mb-6">
                  {selectedImage.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                    Book This Venue
                  </button>
                  <button className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition-colors font-semibold">
                    View More Photos
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
