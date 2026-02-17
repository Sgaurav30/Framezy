'use client'

export default function CTASection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-red-600 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Frame Your Memories?
        </h2>
        <p className="text-xl mb-10 opacity-90">
          Get started today with a free consultation. Our team will help you find the perfect solution for your photography and framing needs.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="px-8 py-3 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300">
            Schedule Consultation
          </button>
          <button className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300">
            Contact Us
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-white border-opacity-20">
          <p className="text-sm">
            📍 Visit our studio | 📞 +1 (555) 123-4567 | ✉️ hello@framezy.com
          </p>
        </div>
      </div>
    </section>
  )
}
