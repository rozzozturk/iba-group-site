"use client"

import { useEffect, useState } from "react"
import { Mail, Menu, X } from "lucide-react"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-40 bg-primary text-primary-foreground transition-all ${scrolled ? "backdrop-blur supports-[backdrop-filter]:bg-primary/85 shadow-sm" : ""}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4">
              <img src="/iba-group-logo.png" alt="İBA Group Logo" className="h-24 w-auto" />
              <div className="text-3xl font-bold">İBA GROUP</div>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="/" className="group relative inline-flex items-center gap-1 text-primary-foreground/90 hover:text-secondary transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-secondary after:to-accent after:transition-all group-hover:after:w-full">
                ANASAYFA
              </a>
              <div className="relative group">
                <button className="group inline-flex items-center gap-1 text-primary-foreground/90 hover:text-secondary transition-colors focus:outline-none">
                  KURUMSAL
                  <svg className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.08 1.04l-4.25 4.25a.75.75 0 01-1.08 0L5.25 8.27a.75.75 0 01-.02-1.06z" clipRule="evenodd" />
                  </svg>
                </button>
                <div className="absolute z-50 left-0 mt-2 w-44 origin-top-left rounded-md bg-card text-foreground shadow-lg ring-1 ring-black/10 opacity-0 scale-95 transition-all group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100">
                  <div className="p-2">
                    <a href="/#hakkimizda" className="block px-3 py-2 rounded hover:bg-muted/60">
                      Hakkımızda
                    </a>
                  </div>
                </div>
              </div>
              <a href="/#projeler" className="group relative inline-flex items-center gap-1 text-primary-foreground/90 hover:text-secondary transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-secondary after:to-accent after:transition-all group-hover:after:w-full">
                PROJELER
              </a>
              <a href="/#hizmetler" className="group relative inline-flex items-center gap-1 text-primary-foreground/90 hover:text-secondary transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-secondary after:to-accent after:transition-all group-hover:after:w-full">
                HİZMETLER
              </a>
              <a href="/iletisim.html" className="group relative inline-flex items-center gap-1 text-primary-foreground/90 hover:text-secondary transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-secondary after:to-accent after:transition-all group-hover:after:w-full">
                İLETİŞİM
              </a>
            </nav>
            <button className="md:hidden" aria-controls="mobile-nav" aria-expanded={mobileMenuOpen} onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen)
              document.body.classList.toggle('no-scroll')
            }}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
          <div className="hidden lg:flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <a href="mailto:info@ibagroupinsaat.com" className="hover:text-secondary transition-colors">
                Bize ulaşın: info@ibagroupinsaat.com
              </a>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-nav" role="dialog" className="md:hidden fixed inset-0 bg-primary/95 text-primary-foreground py-6 px-4">
            <nav className="flex flex-col gap-4 text-sm">
              <a href="/" className="hover:text-accent transition-colors">
                ANASAYFA
              </a>
              <a href="/#hakkimizda" className="hover:text-accent transition-colors">
                HAKKIMIZDA
              </a>
              <a href="/#projeler" className="hover:text-accent transition-colors">
                PROJELER
              </a>
              <a href="/#hizmetler" className="hover:text-accent transition-colors">
                HİZMETLER
              </a>
              <a href="/iletisim.html" className="hover:text-accent transition-colors">
                İLETİŞİM
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}


