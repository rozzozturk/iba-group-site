"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, Building, Users, Award, Target, Menu, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement | null>(null)

  // Mouse tilt + parallax
  const handleMouseMove = (e: React.MouseEvent) => {
    const el = heroRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const mx = (e.clientX - rect.left) / rect.width - 0.5
    const my = (e.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty("--mx", String(mx))
    el.style.setProperty("--my", String(my))
    const parallax = `${my * -20}px`
    el.style.setProperty("--parallax", parallax)
  }

  const handleMouseLeave = () => {
    const el = heroRef.current
    if (!el) return
    el.style.setProperty("--mx", "0")
    el.style.setProperty("--my", "0")
    el.style.setProperty("--parallax", "0px")
  }

  return (
    <div className="min-h-screen bg-background">

      {/* Hero Section */}
      <section
        className="relative h-[420px] md:h-[640px] overflow-hidden group"
        ref={heroRef as any}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="absolute inset-0 [perspective:1000px]">
          <div className="h-full w-full tilt-3d">
            <img
              src="/anafoto.jpg"
              alt="Modern building"
              className="w-full h-full object-cover parallax-translate transition-transform duration-[2000ms] ease-out"
            />
          </div>
          {/* Gradient overlay with animation */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 via-primary/40 to-transparent animate-gradient-move"></div>
          {/* Angled shape overlay (left arrow) with gradient + tilt/parallax */}
          <div
            className="absolute inset-y-0 left-0 w-[68%] bg-gradient-to-tr from-primary/90 via-primary/70 to-transparent animate-slow-float animate-gradient-move tilt-3d parallax-translate transition-transform duration-700"
            style={{ clipPath: "polygon(0 0, 62% 0, 85% 50%, 62% 100%, 0 100%)" }}
          />
          {/* Decorative lines */}
          <div className="absolute left-10 top-8 h-[85%] w-px bg-gradient-to-b from-secondary/30 via-secondary/10 to-transparent animate-pulse-soft"></div>
          <div className="absolute left-16 top-16 h-[80%] w-px bg-gradient-to-b from-secondary/40 via-secondary/10 to-transparent animate-shake-soft"></div>
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-primary-foreground">
            <div className="text-secondary text-sm mb-4 animate-fade-up animate-delay-1000">İBA GROUP</div>
            <h1 className="text-[2.25rem] md:text-6xl font-[700] mb-4 text-balance tracking-[-0.025em] leading-[1.15] [font-variation-settings:'wght'_700] font-[var(--font-hero)] animate-fade-up animate-delay-1000">
              GÜVENLE İNŞA EDİLEN
              <br />
              <span className="text-primary-foreground/90">GELECEK</span>
            </h1>
            <p className="text-base md:text-lg text-primary-foreground/85 mb-8 text-pretty animate-fade-up animate-delay-1500">
              Güvenilir inşaat hizmetleri ile hayallerinizi gerçeğe dönüştürüyoruz. Kaliteli ve zamanında teslim edilen
              projelerle geleceğinizi inşa ediyoruz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animate-delay-2000">
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-3 transition-transform hover:-translate-y-0.5 shadow-md hover:shadow-lg ring-1 ring-secondary/30 hover:ring-secondary">
                PROJELERİMİZ
              </Button>
              <a href="/iletisim.html">
                <Button
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-3 bg-transparent transition-all hover:-translate-y-0.5"
                >
                  BİZE ULAŞIN
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projeler" className="py-20 bg-gradient-to-b from-background to-muted/60">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <div className="text-secondary text-xs tracking-widest uppercase mb-3">İBA GROUP</div>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-3">Projelerimiz</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Seçili projelerimizden öne çıkanlar. Fonksiyonla estetiği birleştiren, zamansız mimari.</p>
          </div>

          <div className="mb-12">
            <h3 className="text-lg font-medium text-foreground/90 mb-6">Tamamlanan Projeler</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              <Card className="group overflow-hidden bg-card/70 backdrop-blur supports-[backdrop-filter]:bg-card/50 border-border/60 hover:border-border transition-all duration-300 rounded-lg hover:-translate-y-1 hover:shadow-xl">
                <div className="aspect-[4/3] relative overflow-hidden rounded-t-lg card-image-hover">
                  <img
                    src="/acıbadem.jpg"
                    alt="Acıbadem Orkide Apartmanı"
                    className="card-image block w-full h-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/50 via-primary/10 to-transparent opacity-60"></div>
                </div>
                <CardContent className="p-5 space-y-3">
                  <div className="text-secondary text-[10px] tracking-widest uppercase">İBA GROUP</div>
                  <h4 className="text-lg font-semibold">Acıbadem Orkide Apartmanı</h4>
                  <p className="text-muted-foreground text-sm">
                    İBA Group 'un Acıbadem'de tamamladığı Orkide Apartmanı projesi, modern tasarım ve yüksek
                    kalite standartlarıyla konforlu ve estetik bir yaşam sunuyor.
                  </p>
                  
                </CardContent>
              </Card>

              <Card className="group overflow-hidden bg-card/70 backdrop-blur supports-[backdrop-filter]:bg-card/50 border-border/60 hover:border-border transition-all duration-300 rounded-lg hover:-translate-y-1 hover:shadow-xl">
                <div className="aspect-[4/3] relative overflow-hidden rounded-t-lg card-image-hover">
                  <img
                    src="/luna-residence-budva..jpg"
                    alt="Montenegro Budva Luna Residence"
                    className="card-image block w-full h-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/50 via-primary/10 to-transparent opacity-60"></div>
                </div>
                <CardContent className="p-5 space-y-3">
                  <div className="text-secondary text-[10px] tracking-widest uppercase">İBA GROUP</div>
                  <h4 className="text-lg font-semibold">Montenegro Budva Luna Residence</h4>
                  <p className="text-muted-foreground text-sm">
                    İBA Group 'un Montenegro Budva'da tamamladığı Luna Residence projesi, deniz manzaralı
                    konumuyla lüks yaşam alanları sunuyor.
                  </p>
                 
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-foreground mb-6">Devam Eden Projeler</h3>
            <div className="grid md:grid-cols-1 max-w-md">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative">
                  <img
                    src="/modern-construction-site-with-building-progress.png"
                    alt="Kadıköy/Kalamış Çam Apartmanı"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="text-secondary text-xs mb-2">İBA GROUP </div>
                  <h4 className="text-xl font-bold mb-3">Kadıköy/Kalamış Çam Apartmanı</h4>
                  <p className="text-muted-foreground text-sm mb-4">
                    İBA Group İnşaat'ın Kadıköy Kalamış'ta devam eden Çam Apartmanı projesi, modern mimari ve yüksek
                    kalite standartlarıyla konforlu yaşam sunacak.
                  </p>
             
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16 text-center">
            <div className="flex flex-col items-center gap-5 p-6 md:p-8 rounded-xl bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition-colors">
              <i className="fas fa-award text-5xl md:text-6xl text-white"></i>
              <div className="text-xl md:text-2xl font-extrabold">Kalite Odaklı</div>
            </div>
            <div className="flex flex-col items-center gap-5 p-6 md:p-8 rounded-xl bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition-colors">
              <i className="fas fa-handshake text-5xl md:text-6xl text-white"></i>
              <div className="text-xl md:text-2xl font-extrabold">Güvenilir İşbirliği</div>
            </div>
            <div className="flex flex-col items-center gap-5 p-6 md:p-8 rounded-xl bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition-colors">
              <i className="fas fa-lightbulb text-5xl md:text-6xl text-white"></i>
              <div className="text-xl md:text-2xl font-extrabold">Yenilikçi Yaklaşım</div>
            </div>
            <div className="flex flex-col items-center gap-5 p-6 md:p-8 rounded-xl bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition-colors">
              <i className="fas fa-city text-5xl md:text-6xl text-white"></i>
              <div className="text-xl md:text-2xl font-extrabold">Vizyoner Çözümler</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="hizmetler" className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="text-secondary text-sm mb-2">İBA GROUP İNŞAAT</div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Hizmetlerimiz</h2>
          </div>

          <div className="grid md:grid-cols-1 max-w-md mx-auto">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Kentsel Dönüşüm</h3>
              <p className="text-muted-foreground text-sm mb-4">
                İBA Group , kentsel dönüşüm projelerinde uzman kadrosu ile modern yaşam alanları oluşturuyor ve
                şehrin yenilenmesine katkı sağlıyor. Şeffaf süreç yönetimi, mimari estetik ve dayanıklılık, yasal
                güvence ve tam memnuniyet ilkeleriyle hareket ediyoruz.
              </p>
            
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="hakkimizda" className="py-20 bg-background scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div className="order-2 md:order-1 card-image-hover rounded-xl overflow-hidden shadow-xl">
              <img
                src="/İBA%20kurumsal%20kimlik.png"
                alt="İBA Group İnşaat"
                className="card-image block w-full h-auto"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="text-secondary text-xs tracking-widest uppercase mb-3">İBA GROUP İNŞAAT</div>
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">Hakkımızda</h2>

              <div className="space-y-4 text-muted-foreground">
                <p className="text-sm md:text-base leading-7">
                  İBA GROUP, inşaat sektöründe uzun yıllara dayanan tecrübesini, yenilikçi bakış açısı ve güçlü
                  mühendislik altyapısıyla birleştirerek hayata geçti. Kuruluşumuzun temelinde; güven, kalite ve
                  vizyoner yaklaşım var.
                </p>

                <div className="bg-muted/70 p-5 rounded-xl border border-border/60">
                  <h4 className="font-semibold text-foreground mb-2">Misyonumuz</h4>
                  <p className="text-sm leading-7">
                    Kentsel dönüşüm projelerinde şeffaf süreç yönetimi, mimari estetik ve dayanıklılık, yasal güvence ve
                    tam memnuniyet ilkeleriyle hareket ediyoruz.
                  </p>
                </div>

                <div className="bg-accent/10 p-5 rounded-xl border border-secondary/30">
                  <h4 className="font-semibold text-foreground mb-2">Vizyonumuz</h4>
                  <p className="text-sm leading-7">
                    Önümüzdeki 10 yılda, Türkiye'de kentsel dönüşüm denildiğinde ilk akla gelen güvenilir markalardan
                    biri olmak.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  <div className="text-center p-5 bg-muted/60 rounded-xl border border-border/60">
                    <div className="text-2xl font-semibold text-secondary">Güven</div>
                    <div className="text-xs text-muted-foreground mt-1">Taahhüdüne sadık ilişki</div>
                  </div>
                  <div className="text-center p-5 bg-muted/60 rounded-xl border border-border/60">
                    <div className="text-2xl font-semibold text-secondary">Kalite</div>
                    <div className="text-xs text-muted-foreground mt-1">Uluslararası standartlar</div>
                  </div>
                </div>
              </div>

              <div className="mt-6">
               
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="iletisim" className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <img src="/iba-group-logo.png" alt="İBA Group Logo" className="h-16 md:h-20 w-auto mb-4" />
              <div className="text-2xl font-bold mb-4">İBA GROUP</div>
              <p className="text-primary-foreground/85 text-sm">
                Vizyoner proje, güvenli dönüşüm. Güvenilir inşaat hizmetleri ile hayallerinizi gerçeğe dönüştürüyoruz.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Hızlı Linkler</h3>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>
                  <a href="#" className="hover:text-secondary">
                    Anasayfa
                  </a>
                </li>
                <li>
                  <a href="#projeler" className="hover:text-secondary">
                    Projeler
                  </a>
                </li>
                <li>
                  <a href="#hizmetler" className="hover:text-secondary">
                    Hizmetler
                  </a>
                </li>
                <li>
                  <a href="#iletisim" className="hover:text-secondary">
                    İletişim
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">İletişim</h3>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  0532 164 58 34
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  0544 388 6009
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  info@ibagroupinsaat.com
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  İstanbul, Türkiye
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-primary-foreground/60">
            <p>&copy; 2025 İBA Group İnşaat. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
