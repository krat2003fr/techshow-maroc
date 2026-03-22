'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Download, FileText, CheckCircle } from 'lucide-react'

export function DownloadGuideSection() {
  return (
    <section className="py-20 bg-zinc-950 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-orange-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-zinc-900/50 border-zinc-800 hover:border-orange-500/30 transition-all duration-300">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto h-16 w-16 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center mb-4 shadow-lg shadow-orange-500/25">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl text-white">
                Guide de Déploiement
              </CardTitle>
              <p className="text-zinc-400 mt-2">
                Tutoriel complet pour déployer TechShow sur Hostinger
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Contenu du guide */}
              <ul className="space-y-2 text-sm text-zinc-300">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-orange-400" />
                  Installation et configuration du VPS
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-orange-400" />
                  Configuration Nginx et SSL
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-orange-400" />
                  Déploiement avec PM2
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-orange-400" />
                  Migration base de données
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-orange-400" />
                  Checklist et dépannage
                </li>
              </ul>

              {/* Bouton de téléchargement */}
              <div className="pt-4">
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 gap-2 shadow-lg shadow-orange-500/25"
                  asChild
                >
                  <a href="/api/download/guide" download>
                    <Download className="h-5 w-5" />
                    Télécharger le PDF
                  </a>
                </Button>
              </div>

              <p className="text-xs text-zinc-500 text-center">
                Format PDF - 9 sections détaillées
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
