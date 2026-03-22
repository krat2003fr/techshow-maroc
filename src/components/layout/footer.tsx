'use client'

import Link from 'next/link'
import { Sparkles, Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  platform: [
    { name: 'Techniciens', href: '#techniciens' },
    { name: 'Missions', href: '#missions' },
    { name: 'Agences', href: '#agences' },
    { name: 'Organisateurs', href: '#' },
  ],
  resources: [
    { name: "Centre d'aide", href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Guides', href: '#' },
    { name: 'FAQ', href: '#' },
  ],
  legal: [
    { name: "Conditions d'utilisation", href: '#' },
    { name: 'Politique de confidentialité', href: '#' },
    { name: 'Mentions légales', href: '#' },
  ],
}

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
]

export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-red-600 shadow-lg shadow-orange-500/25 group-hover:shadow-orange-500/40 transition-shadow">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">TechShow</span>
            </Link>
            <p className="text-zinc-400 mb-6 max-w-sm leading-relaxed">
              La première plateforme de mise en relation entre les techniciens du spectacle et les professionnels de l'événementiel au Maroc.
            </p>
            <div className="space-y-3 text-sm text-zinc-400">
              <div className="flex items-center gap-2 group">
                <div className="p-2 rounded-lg bg-zinc-900 group-hover:bg-orange-500/20 transition-colors">
                  <Mail className="h-4 w-4 text-orange-400" />
                </div>
                <span className="group-hover:text-white transition-colors">contact@techshow.ma</span>
              </div>
              <div className="flex items-center gap-2 group">
                <div className="p-2 rounded-lg bg-zinc-900 group-hover:bg-orange-500/20 transition-colors">
                  <Phone className="h-4 w-4 text-orange-400" />
                </div>
                <span className="group-hover:text-white transition-colors">+212 5XX XX XX XX</span>
              </div>
              <div className="flex items-center gap-2 group">
                <div className="p-2 rounded-lg bg-zinc-900 group-hover:bg-orange-500/20 transition-colors">
                  <MapPin className="h-4 w-4 text-orange-400" />
                </div>
                <span className="group-hover:text-white transition-colors">Casablanca, Maroc</span>
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Plateforme</h3>
            <ul className="space-y-3">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 hover:text-orange-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Ressources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 hover:text-orange-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Légal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 hover:text-orange-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-500">
            © 2024 TechShow. Tous droits réservés.{' '}
            <span className="text-orange-400">Fait avec ❤️ au Maroc</span>
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <Link
                key={social.name}
                href={social.href}
                className="p-2 rounded-lg bg-zinc-900 text-zinc-400 hover:text-orange-400 hover:bg-zinc-800 transition-all"
              >
                <social.icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
