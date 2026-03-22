'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Play, Users, Briefcase, Star } from 'lucide-react'
import Link from 'next/link'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-zinc-900 to-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5" />
      
      {/* Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-radial from-orange-500/20 via-red-500/10 to-transparent rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/20 text-orange-400 text-sm font-medium border border-orange-500/30">
              <Star className="h-4 w-4 fill-orange-400" />
              TechShow - La plateforme #1 du spectacle au Maroc
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Connectez les{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                talents
              </span>{' '}
              du spectacle
            </h1>
            
            <p className="text-lg text-zinc-400 max-w-lg">
              La première plateforme marocaine qui met en relation les techniciens du spectacle 
              avec les agences de production, prestataires et organisateurs de festivals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 gap-2 text-white shadow-lg shadow-orange-500/25" asChild>
                <Link href="#inscription">
                  Commencer gratuitement
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 border-zinc-700 hover:bg-zinc-800">
                <Play className="h-4 w-4" />
                Voir la démo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
                <p className="text-3xl font-bold text-orange-400">500+</p>
                <p className="text-sm text-zinc-500">Techniciens</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
                <p className="text-3xl font-bold text-orange-400">120+</p>
                <p className="text-sm text-zinc-500">Agences</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
                <p className="text-3xl font-bold text-orange-400">300+</p>
                <p className="text-sm text-zinc-500">Missions</p>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative hidden lg:block">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-zinc-800">
              <img
                src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=600&h=400&fit=crop"
                alt="Spectacle au Maroc"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              {/* Overlay Cards */}
              <div className="absolute bottom-4 left-4 right-4 bg-zinc-900/90 backdrop-blur-sm rounded-lg p-4 border border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">+50 techniciens disponibles</p>
                    <p className="text-sm text-zinc-400">Cette semaine à Casablanca</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-zinc-900 rounded-xl shadow-lg p-4 border border-zinc-800 animate-bounce">
              <Briefcase className="h-8 w-8 text-orange-400" />
            </div>
            
            {/* Glow */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-orange-500/30 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
