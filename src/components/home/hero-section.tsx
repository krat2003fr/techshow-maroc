'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Play, Users, Briefcase, Star } from 'lucide-react'
import Link from 'next/link'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-50/50 to-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5" />
      
      <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-medium">
              <Star className="h-4 w-4 fill-amber-500" />
              TechShow - La plateforme #1 du spectacle au Maroc
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Connectez les{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
                talents
              </span>{' '}
              du spectacle
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-lg">
              La première plateforme marocaine qui met en relation les techniciens du spectacle 
              avec les agences de production, prestataires et organisateurs de festivals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 gap-2" asChild>
                <Link href="#inscription">
                  Commencer gratuitement
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Play className="h-4 w-4" />
                Voir la démo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-foreground">500+</p>
                <p className="text-sm text-muted-foreground">Techniciens</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-foreground">120+</p>
                <p className="text-sm text-muted-foreground">Agences</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-foreground">300+</p>
                <p className="text-sm text-muted-foreground">Missions</p>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative hidden lg:block">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=600&h=400&fit=crop"
                alt="Spectacle au Maroc"
                className="w-full h-auto"
              />
              {/* Overlay Cards */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold">+50 techniciens disponibles</p>
                    <p className="text-sm text-muted-foreground">Cette semaine à Casablanca</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4 animate-bounce">
              <Briefcase className="h-8 w-8 text-amber-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
