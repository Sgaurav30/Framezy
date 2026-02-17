'use client'

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image/Visual */}
          <div className="relative">
            <div className="absolute -top-8 -left-8 w-72 h-72 bg-orange-400 opacity-20 rounded-full filter blur-3xl"></div>
            <div className="relative z-10 bg-gradient-to-br from-orange-400 to-red-500 p-12 rounded-lg text-white text-center">
              <div className="text-8xl mb-4">📸</div>
              <h3 className="text-3xl font-bold mb-2">About Framezy</h3>
              <p className="text-lg opacity-90">Preserving Memories Since 2020</p>
            </div>
          </div>

          {/* Right side - Content */}
          <div>
            <h2 className="section-title">Your Trusted Partner in Memories</h2>
            <p className="text-gray-600 mb-6">
              At Framezy, we believe that photographs are more than just images—they're windows to precious moments, emotions, and stories that deserve to be cherished and displayed beautifully.
            </p>
            <p className="text-gray-600 mb-6">
              Founded with a passion for photography and craftsmanship, we've been helping individuals and families preserve their most treasured memories through professional photography, expert picture restoration, and custom framing solutions.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-orange-400 mb-2">500+</div>
                <p className="text-sm text-gray-600">Happy Customers</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-orange-400 mb-2">1000+</div>
                <p className="text-sm text-gray-600">Photos Restored</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-orange-400 mb-2">5★</div>
                <p className="text-sm text-gray-600">Average Rating</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-orange-400 mb-2">50+</div>
                <p className="text-sm text-gray-600">Frame Designs</p>
              </div>
            </div>

            <p className="text-gray-600 mb-6">
              Whether it's a vintage family heirloom that needs restoration, a wedding day you want to remember forever, or simply finding the perfect frame for your favorite photo, Framezy is here to help.
            </p>

            <button className="btn-primary">
              Learn More About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
