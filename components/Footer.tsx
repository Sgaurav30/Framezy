'use client'

import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-orange-400">Framezy</h3>
            <p className="text-gray-300 text-sm">
              Preserving memories through professional photography and custom framing.
            </p>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="#" className="hover:text-orange-400 transition-colors">Event Photography</Link></li>
              <li><Link href="#" className="hover:text-orange-400 transition-colors">Picture Restoration</Link></li>
              <li><Link href="#" className="hover:text-orange-400 transition-colors">Printing Services</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="#about" className="hover:text-orange-400 transition-colors">About</Link></li>
              <li><Link href="#products" className="hover:text-orange-400 transition-colors">Products</Link></li>
              <li><Link href="#" className="hover:text-orange-400 transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>📞 +1 (555) 123-4567</li>
              <li>✉️ hello@framezy.com</li>
              <li>📍 123 Photo Lane, Studio City, CA</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {currentYear} Framezy. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <Link href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-orange-400 transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-orange-400 transition-colors">Social Media</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
