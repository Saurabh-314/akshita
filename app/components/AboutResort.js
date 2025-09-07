'use client'

import { motion } from 'framer-motion'
import { Bed, Utensils, Waves, Heart, Star, Users, MapPin, Phone } from 'lucide-react'

export default function AboutResort() {
  const amenities = [
    {
      icon: Bed,
      title: 'Luxury Rooms',
      description: '112 beautifully appointed rooms with modern amenities and stunning views'
    },
    {
      icon: Utensils,
      title: 'Fine Dining',
      description: 'Multi-cuisine restaurants serving authentic local and international dishes'
    },
    {
      icon: Waves,
      title: 'Swimming Pool',
      description: 'Luxurious pool area perfect for relaxation and special celebrations'
    },
    {
      icon: Heart,
      title: 'Spa & Wellness',
      description: 'Rejuvenating spa services and wellness facilities for complete relaxation'
    }
  ]

  const roomImages = [
    {
      src: '/rooms/luxury-suite.jpg',
      title: 'Luxury Suite',
      description: 'Spacious suites with premium amenities'
    },
    {
      src: '/rooms/deluxe-room.jpg',
      title: 'Deluxe Room',
      description: 'Comfortable rooms with modern facilities'
    },
    {
      src: '/rooms/family-room.jpg',
      title: 'Family Room',
      description: 'Perfect for families and group stays'
    }
  ]

  return (
    <section id="amenities" className="py-20 bg-gray-50">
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
          <p className="text-xl text-gray-600 mb-4">Our Luxury Rooms</p>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto">
            Experience the perfect blend of luxury accommodation and world-class hospitality. 
            Our resort offers 112 beautifully appointed rooms designed to provide comfort 
            and elegance for you and your guests.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Resort Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
                <div className="w-full h-full bg-[url('/resort/exterior.jpg')] bg-cover bg-center bg-no-repeat"></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              
              {/* Overlay Content */}
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Anantum Gateway Resorts</h3>
                <p className="text-lg opacity-90">Luxury Wedding Destination</p>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-pink-400 rounded-full animate-pulse delay-1000"></div>
          </motion.div>

          {/* Room Images Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Luxury Accommodation</h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our 112 luxury rooms are designed to provide the perfect blend of comfort, 
              elegance, and modern amenities. Each room is thoughtfully appointed with 
              premium furnishings and offers stunning views of the surrounding landscape.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {roomImages.map((room, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group cursor-pointer"
                >
                  <div className="relative rounded-lg overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
                    <div className="aspect-square bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
                      <div className="w-full h-full bg-[url('/rooms/placeholder.jpg')] bg-cover bg-center bg-no-repeat group-hover:scale-110 transition-transform duration-500"></div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h4 className="font-semibold text-sm">{room.title}</h4>
                      <p className="text-xs opacity-90">{room.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Amenities Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Luxury Amenities</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {amenities.map((amenity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <amenity.icon className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">{amenity.title}</h4>
                <p className="text-gray-600 leading-relaxed">{amenity.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white text-center"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Contact us to get best deals
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="flex items-center justify-center space-x-3">
              <Phone className="w-6 h-6" />
              <div>
                <p className="font-semibold">Call Us</p>
                <a href="tel:+917253000984" className="text-lg hover:text-blue-300 transition-colors">
                  +91-7253000984
                </a>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-3">
              <MapPin className="w-6 h-6" />
              <div>
                <p className="font-semibold">Visit Us</p>
                <p className="text-sm opacity-90">
                  Jim Corbett Ramnagar,<br />
                  Villa Malpur-kogi, Nainital
                </p>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-3">
              <Users className="w-6 h-6" />
              <div>
                <p className="font-semibold">Capacity</p>
                <p className="text-lg">112 Luxury Rooms</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-colors font-semibold text-lg">
              Book Your Stay
            </button>
            <a
              href="tel:+917253000984"
              className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-blue-600 transition-colors font-semibold text-lg"
            >
              Call Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
