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
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Briefcase,
    title: 'Agences & Producteurs',
    description: 'Trouvez les meilleurs techniciens pour vos productions et gérez vos équipes.',
    features: ['Recherche par compétence', 'Gestion d\'équipes', 'Historique de collaborations'],
    color: 'from-amber-500 to-orange-600',
  },
  {
    icon: Calendar,
    title: 'Organisateurs',
    description: 'Recrutez des équipes techniques complètes pour vos festivals et événements.',
    features: ['Recrutement groupé', 'Gestion multi-sites', 'Budget optimisé'],
    color: 'from-purple-500 to-pink-500',
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Une plateforme complète pour le spectacle
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tous les outils nécessaires pour connecter les talents et les opportunités dans l'industrie du spectacle marocaine.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((feature, index) => (
            <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* User Types */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pour tous les acteurs du spectacle
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Que vous soyez technicien, agence ou organisateur, Spectacle Maroc a été conçu pour vous.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {userTypes.map((type, index) => (
            <Card key={index} className="relative overflow-hidden group hover:shadow-xl transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                <div className={`w-full h-full bg-gradient-to-br ${type.color} rounded-bl-[100px]`} />
              </div>
              <CardHeader>
                <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${type.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <type.icon className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-xl">{type.title}</CardTitle>
                <CardDescription className="text-base">
                  {type.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {type.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className={`h-1.5 w-1.5 rounded-full bg-gradient-to-br ${type.color}`} />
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
