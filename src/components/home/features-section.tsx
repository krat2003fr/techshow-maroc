'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Search,
  Shield,
  MessageSquare,
  Star,
  Calendar,
  Wallet,
  Users,
  Briefcase,
} from 'lucide-react'

const features = [
  {
    icon: Search,
    title: 'Recherche Avancée',
    description: 'Trouvez les techniciens par compétence, ville, disponibilité et tarif. Filtrez par spécialité : son, lumière, vidéo, structure.',
  },
  {
    icon: Shield,
    title: 'Profils Vérifiés',
    description: 'Tous les profils sont vérifiés. Consultez les avis, les réalisations et les certifications de chaque professionnel.',
  },
  {
    icon: MessageSquare,
    title: 'Messagerie Intégrée',
    description: 'Communiquez directement avec les techniciens et les agences via notre messagerie sécurisée et instantanée.',
  },
  {
    icon: Calendar,
    title: 'Gestion des Disponibilités',
    description: 'Les techniciens indiquent leurs disponibilités. Vous savez immédiatement qui est libre pour votre événement.',
  },
  {
    icon: Wallet,
    title: 'Tarifs Transparents',
    description: 'Les tarifs journaliers sont affichés. Pas de surprises, négociez directement avec les professionnels.',
  },
  {
    icon: Star,
    title: 'Système d\'Avis',
    description: 'Après chaque mission, évaluez et laissez un avis. Construisez une réputation de confiance.',
  },
]

const userTypes = [
  {
    icon: Users,
    title: 'Techniciens',
    description: 'Créez votre profil, showcasez vos compétences et trouvez des missions passionnantes.',
    features: ['Portfolio de réalisations', 'Calendrier de disponibilité', 'Alertes de missions'],
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Briefcase,
    title: 'Agences & Producteurs',
    description: 'Trouvez les meilleurs techniciens pour vos productions et gérez vos équipes.',
    features: ['Recherche par compétence', 'Gestion d\'équipes', 'Historique de collaborations'],
    gradient: 'from-orange-500 to-red-600',
  },
  {
    icon: Calendar,
    title: 'Organisateurs',
    description: 'Recrutez des équipes techniques complètes pour vos festivals et événements.',
    features: ['Recrutement groupé', 'Gestion multi-sites', 'Budget optimisé'],
    gradient: 'from-purple-500 to-pink-500',
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-background relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 mb-6">
            <span className="text-orange-400 font-medium">✨ Fonctionnalités</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Une plateforme{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
              complète
            </span>{' '}
            pour le spectacle
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Tous les outils nécessaires pour connecter les talents et les opportunités dans l'industrie du spectacle marocaine.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-zinc-900/50 border-zinc-800 hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/5 transition-all duration-300"
            >
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center mb-4 shadow-lg shadow-orange-500/25">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-white">{feature.title}</CardTitle>
                <CardDescription className="text-zinc-400 text-base">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* User Types */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pour tous les{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
              acteurs
            </span>{' '}
            du spectacle
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Que vous soyez technicien, agence ou organisateur, TechShow a été conçu pour vous.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {userTypes.map((type, index) => (
            <Card 
              key={index} 
              className="relative overflow-hidden group bg-zinc-900/50 border-zinc-800 hover:border-orange-500/30 transition-all duration-300"
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${type.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              
              <CardHeader className="relative z-10">
                <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${type.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <type.icon className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-xl text-white">{type.title}</CardTitle>
                <CardDescription className="text-zinc-400 text-base">
                  {type.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <ul className="space-y-3">
                  {type.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-zinc-300">
                      <div className={`h-2 w-2 rounded-full bg-gradient-to-br ${type.gradient}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
