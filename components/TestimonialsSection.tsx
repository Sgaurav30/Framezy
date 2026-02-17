'use client'

import { useState } from 'react'

interface Testimonial {
  id: number
  name: string
  role: string
  image: string
  text: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Wedding Customer',
    image: '👰',
    text: 'Framezy captured our wedding day perfectly! The final prints look absolutely stunning on our walls. Can\'t recommend them enough!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Photo Restoration Client',
    image: '🧑',
    text: 'I had a damaged family photo from 1985. The restoration work was incredible—it looks like it was taken yesterday. Amazing service!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Corporate Event',
    image: '👩',
    text: 'Professional, punctual, and creative. The photos from our company event were perfect. They really know how to capture the essence!',
    rating: 5,
  },
]

export default function TestimonialsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">Real stories from real people</p>
        </div>

        {/* Testimonials Carousel */}
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 mb-8">
          <div className="mb-6">
            <div className="text-4xl mb-4">{testimonials[activeTestimonial].image}</div>
            <div className="flex gap-1 mb-4">
              {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-xl">★</span>
              ))}
            </div>
          </div>

          <p className="text-xl text-gray-700 mb-6 leading-relaxed italic">
            "{testimonials[activeTestimonial].text}"
          </p>

          <div>
            <p className="font-bold text-gray-900">
              {testimonials[activeTestimonial].name}
            </p>
            <p className="text-sm text-gray-600">
              {testimonials[activeTestimonial].role}
            </p>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-3">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTestimonial(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeTestimonial === idx
                  ? 'bg-orange-400 w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
