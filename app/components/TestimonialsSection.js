'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

export default function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Priya & Rajesh',
      location: 'Delhi',
      date: 'March 2024',
      rating: 5,
      text: 'Thanks to the couple for giving such WONDERFUL FEEDBACK about their wedding experience. Anantum Gateway Resorts made our dream wedding come true with their exceptional service and beautiful venues.',
      image: '/testimonials/couple1.jpg',
      weddingType: 'Destination Wedding'
    },
    {
      id: 2,
      name: 'Anita & Vikram',
      location: 'Mumbai',
      date: 'February 2024',
      rating: 5,
      text: 'The outdoor garden wedding setup was absolutely magical! The team went above and beyond to make our special day perfect. Highly recommended for anyone looking for a luxury wedding experience.',
      image: '/testimonials/couple2.jpg',
      weddingType: 'Garden Wedding'
    },
    {
      id: 3,
      name: 'Sneha & Arjun',
      location: 'Bangalore',
      date: 'January 2024',
      rating: 5,
      text: 'From the initial planning to the final celebration, everything was handled with utmost care and professionalism. The poolside wedding venue was breathtaking and our guests are still talking about it!',
      image: '/testimonials/couple3.jpg',
      weddingType: 'Poolside Wedding'
    },
    {
      id: 4,
      name: 'Meera & Karan',
      location: 'Pune',
      date: 'December 2023',
      rating: 5,
      text: 'The indoor banquet hall was beautifully decorated and the service was impeccable. Our families were impressed with the attention to detail and the warm hospitality of the entire team.',
      image: '/testimonials/couple4.jpg',
      weddingType: 'Indoor Banquet'
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="reviews" className="py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('/pattern.svg')] bg-repeat"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-playfair">
            Our Prestigious Client Reviews
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from the couples who chose Anantum Gateway Resorts for their special day. 
            Their stories inspire us to continue delivering exceptional wedding experiences.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Main Testimonial Card */}
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
          >
            {/* Background Image */}
            <div className="absolute inset-0 opacity-10">
              <div className="w-full h-full bg-[url('/testimonials/background.jpg')] bg-cover bg-center bg-no-repeat"></div>
            </div>

            {/* Quote Icon */}
            <div className="absolute top-6 right-6">
              <Quote className="w-12 h-12 text-blue-200" />
            </div>

            <div className="relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Testimonial Content */}
                <div className="space-y-6">
                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonials[currentSlide].rating)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <blockquote className="text-xl md:text-2xl text-gray-800 leading-relaxed font-medium">
                    "{testimonials[currentSlide].text}"
                  </blockquote>

                  {/* Couple Info */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                        {testimonials[currentSlide].name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-900">
                          {testimonials[currentSlide].name}
                        </h4>
                        <p className="text-gray-600">
                          {testimonials[currentSlide].location} • {testimonials[currentSlide].date}
                        </p>
                        <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium mt-2">
                          {testimonials[currentSlide].weddingType}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Card */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                  <div className="text-center space-y-4">
                    <div className="flex items-center justify-center space-x-3 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-lg">A</span>
                      </div>
                      <div>
                        <h5 className="font-bold text-gray-900">ANANTUM GATEWAY RESORTS</h5>
                        <p className="text-sm text-gray-600">Luxury Wedding Destination</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <a
                        href="tel:+917253000984"
                        className="block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                      >
                        CALL NOW: +91-7253000984
                      </a>
                      
                      <a
                        href="mailto:events@anantumgatewayresorts.com"
                        className="block text-blue-600 hover:text-blue-700 font-medium"
                      >
                        events@anantumgatewayresorts.com
                      </a>
                      
                      <a
                        href="https://www.anantumgatewayresorts.com"
                        className="block text-gray-600 hover:text-blue-600 font-medium"
                      >
                        www.anantumgatewayresorts.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg hover:bg-white transition-colors z-20"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg hover:bg-white transition-colors z-20"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-blue-600' : 'bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Thank You Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Thank You</h3>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Thanks to this lovely couple for their wonderful feedback about their wedding 
            experience at our resort! We're honored to be part of your special day.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
