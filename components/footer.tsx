import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Practice Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">SmileCare Dental</h3>
            <p className="text-blue-200 text-sm leading-relaxed">
              Providing exceptional dental care with the latest technology and a gentle touch. Your smile is our
              priority.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-blue-300 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-blue-300 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-blue-300 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                  Preventative Care
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                  Cosmetic Dentistry
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                  Dental Implants
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                  Invisalign
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                  Emergency Care
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                  TMJ Therapy
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                  Meet Our Team
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                  Patient Reviews
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                  Insurance
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-blue-300 mt-0.5 flex-shrink-0" />
                <div className="text-blue-200">
                  <p>123 Dental Street</p>
                  <p>Suite 100</p>
                  <p>Your City, ST 12345</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-blue-300 flex-shrink-0" />
                <a href="tel:+15551234567" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                  (555) 123-4567
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-blue-300 flex-shrink-0" />
                <a
                  href="mailto:info@smilecare.com"
                  className="text-blue-200 hover:text-white transition-colors cursor-pointer"
                >
                  info@smilecare.com
                </a>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="h-4 w-4 text-blue-300 mt-0.5 flex-shrink-0" />
                <div className="text-blue-200">
                  <p>Mon-Fri: 8:00 AM - 6:00 PM</p>
                  <p>Sat: 9:00 AM - 3:00 PM</p>
                  <p>Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-blue-200 text-sm text-center md:text-left">
              © 2024 SmileCare Dental. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                Privacy Policy
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                Terms of Service
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors cursor-pointer">
                HIPAA Notice
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
