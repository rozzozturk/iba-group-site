"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="pt-24 pb-16 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <div className="text-secondary text-xs tracking-widest uppercase mb-3">İletişim</div>
            <h1 className="text-3xl md:text-4xl font-semibold">Bize Ulaşın</h1>
            <p className="text-muted-foreground mt-2">Aşağıdaki formu doldurun, en kısa sürede dönüş yapalım.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <Card className="p-6">
              <CardContent className="space-y-4 p-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input placeholder="Ad Soyad" />
                  <Input placeholder="E-posta" type="email" />
                </div>
                <Input placeholder="Konu" />
                <Textarea placeholder="Mesajınız" className="min-h-[140px]" />
                <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">Gönder</Button>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card className="p-6">
                <CardContent className="space-y-3 p-0">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-secondary" />
                    <a href="mailto:info@ibagroupinsaat.com" className="hover:text-secondary">info@ibagroupinsaat.com</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-secondary" />
                    <span>0532 164 58 34</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-secondary" />
                    <span>İstanbul, Türkiye</span>
                  </div>
                </CardContent>
              </Card>
            
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}


