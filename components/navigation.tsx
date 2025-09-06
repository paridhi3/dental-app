"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ChevronDown, Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl sm:text-2xl font-bold text-primary cursor-pointer">
              SmileCare Dental
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-6">
              {/* About Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium flex items-center transition-colors cursor-pointer">
                  ABOUT <ChevronDown className="ml-1 h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48">
                  <DropdownMenuItem>
                    <Link href="/reviews" className="w-full cursor-pointer">
                      REVIEWS
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/insurance" className="w-full cursor-pointer">
                      INSURANCE
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/technologies" className="w-full cursor-pointer">
                      TECHNOLOGIES
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Link
                href="/meet"
                className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors cursor-pointer"
              >
                MEET
              </Link>

              {/* Services Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium flex items-center transition-colors cursor-pointer">
                  SERVICES <ChevronDown className="ml-1 h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 max-h-96 overflow-y-auto">
                  <DropdownMenuItem>
                    <Link href="/services/preventative" className="cursor-pointer">
                      PREVENTATIVE
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/services/cosmetic" className="cursor-pointer">
                      COSMETIC
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/services/restorative" className="cursor-pointer">
                      RESTORATIVE
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/services/emergency" className="cursor-pointer">
                      EMERGENCY
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/services/endodontics" className="cursor-pointer">
                      ENDODONTICS
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/services/periodontics" className="cursor-pointer">
                      PERIODONTICS
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/services/dental-implants" className="cursor-pointer">
                      DENTAL IMPLANTS
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/services/tmj-bite-therapy" className="cursor-pointer">
                      TMJ/BITE THERAPY
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/services/botox-tmj" className="cursor-pointer">
                      BOTOX FOR TMJ
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/services/oral-appliances" className="cursor-pointer">
                      ORAL APPLIANCES
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/services/therapeutic-injections" className="cursor-pointer">
                      THERAPEUTIC INJECTIONS
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/services/jaw-slimming" className="cursor-pointer">
                      JAW SLIMMING
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/services/invisalign" className="cursor-pointer">
                      INVISALIGN
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Link
                href="/conditions"
                className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors cursor-pointer"
              >
                CONDITIONS
              </Link>
              <Link
                href="/blog"
                className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors cursor-pointer"
              >
                BLOG
              </Link>
              <Link
                href="/contact"
                className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors cursor-pointer"
              >
                CONTACT
              </Link>
              <Link
                href="/appointments"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer"
              >
                APPOINTMENTS
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation - Enhanced */}
        {isOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {/* Mobile About Section */}
              <div className="space-y-1">
                <div className="px-3 py-2 text-base font-medium text-gray-500 uppercase tracking-wide">About</div>
                <Link
                  href="/reviews"
                  className="block px-6 py-2 text-sm text-foreground hover:text-primary hover:bg-gray-50 cursor-pointer"
                >
                  Reviews
                </Link>
                <Link
                  href="/insurance"
                  className="block px-6 py-2 text-sm text-foreground hover:text-primary hover:bg-gray-50 cursor-pointer"
                >
                  Insurance
                </Link>
                <Link
                  href="/technologies"
                  className="block px-6 py-2 text-sm text-foreground hover:text-primary hover:bg-gray-50 cursor-pointer"
                >
                  Technologies
                </Link>
              </div>

              <Link
                href="/meet"
                className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-gray-50 cursor-pointer"
              >
                MEET
              </Link>

              {/* Mobile Services Section */}
              <div className="space-y-1">
                <div className="px-3 py-2 text-base font-medium text-gray-500 uppercase tracking-wide">Services</div>
                <Link
                  href="/services/preventative"
                  className="block px-6 py-2 text-sm text-foreground hover:text-primary hover:bg-gray-50 cursor-pointer"
                >
                  Preventative
                </Link>
                <Link
                  href="/services/cosmetic"
                  className="block px-6 py-2 text-sm text-foreground hover:text-primary hover:bg-gray-50 cursor-pointer"
                >
                  Cosmetic
                </Link>
                <Link
                  href="/services/restorative"
                  className="block px-6 py-2 text-sm text-foreground hover:text-primary hover:bg-gray-50 cursor-pointer"
                >
                  Restorative
                </Link>
                <Link
                  href="/services/emergency"
                  className="block px-6 py-2 text-sm text-foreground hover:text-primary hover:bg-gray-50 cursor-pointer"
                >
                  Emergency
                </Link>
              </div>

              <Link
                href="/conditions"
                className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-gray-50 cursor-pointer"
              >
                CONDITIONS
              </Link>
              <Link
                href="/blog"
                className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-gray-50 cursor-pointer"
              >
                BLOG
              </Link>
              <Link
                href="/contact"
                className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-gray-50 cursor-pointer"
              >
                CONTACT
              </Link>
              <Link
                href="/appointments"
                className="block mx-3 my-2 px-4 py-2 bg-blue-600 text-white rounded-md text-base font-medium text-center cursor-pointer"
              >
                APPOINTMENTS
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
