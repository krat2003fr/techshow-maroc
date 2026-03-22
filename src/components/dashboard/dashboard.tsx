'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAuthStore } from '@/store/auth-store'
import {
  Briefcase,
  Users,
  MessageSquare,
  Calendar,
  Star,
  TrendingUp,
  Clock,
  CheckCircle,
  FileText,
  Plus,
  ArrowRight,
  Bell,
} from 'lucide-react'
import Link from 'next/link'

const quickActions = {
  TECHNICIAN: [
    { label: 'Compléter mon profil', href: '#', icon: FileText },
    { label: 'Voir les missions', href: '#missions', icon: Briefcase },
    { label: 'Mes candidatures', href: '#', icon: CheckCircle },
    { label: 'Mes messages', href: '#', icon: MessageSquare },
  ],
  AGENCY: [
    { label: 'Publier une mission', href: '#', icon: Plus },
    { label: 'Rechercher des techniciens', href: '#techniciens', icon: Users },
    { label: 'Mes missions', href: '#', icon: Briefcase },
    { label: 'Messagerie', href: '#', icon: MessageSquare },
  ],
  ORGANIZER: [
    { label: 'Créer un événement', href: '#', icon: Plus },
    { label: 'Trouver des équipes', href: '#techniciens', icon: Users },
    { label: 'Mes événements', href: '#', icon: Calendar },
    { label: 'Messages', href: '#', icon: MessageSquare },
  ],
  PROVIDER: [
    { label: 'Ajouter du matériel', href: '#', icon: Plus },
    { label: 'Voir les demandes', href: '#', icon: Briefcase },
    { label: 'Mon catalogue', href: '#', icon: FileText },
    { label: 'Messages', href: '#', icon: MessageSquare },
  ],
}

const stats = {
  TECHNICIAN: [
    { label: 'Missions terminées', value: '24', icon: CheckCircle, color: 'text-green-600' },
    { label: 'Candidatures en cours', value: '3', icon: Clock, color: 'text-orange-600' },
    { label: 'Note moyenne', value: '4.9', icon: Star, color: 'text-orange-500' },
    { label: 'Vues du profil', value: '156', icon: TrendingUp, color: 'text-blue-600' },
  ],
  AGENCY: [
    { label: 'Missions publiées', value: '12', icon: Briefcase, color: 'text-orange-600' },
    { label: 'Techniciens recrutés', value: '45', icon: Users, color: 'text-green-600' },
    { label: 'Candidatures reçues', value: '28', icon: FileText, color: 'text-blue-600' },
    { label: 'Note moyenne', value: '4.8', icon: Star, color: 'text-orange-500' },
  ],
  ORGANIZER: [
    { label: 'Événements créés', value: '8', icon: Calendar, color: 'text-purple-600' },
    { label: 'Équipes formées', value: '15', icon: Users, color: 'text-green-600' },
    { label: 'Missions actives', value: '3', icon: Briefcase, color: 'text-orange-600' },
    { label: 'Budget optimisé', value: '-15%', icon: TrendingUp, color: 'text-blue-600' },
  ],
  PROVIDER: [
    { label: 'Matériels proposés', value: '32', icon: FileText, color: 'text-orange-600' },
    { label: 'Locations ce mois', value: '18', icon: CheckCircle, color: 'text-green-600' },
    { label: 'Demandes reçues', value: '7', icon: Bell, color: 'text-blue-600' },
    { label: 'Note moyenne', value: '4.7', icon: Star, color: 'text-orange-500' },
  ],
}

const recentActivities = [
  { type: 'mission', message: 'Nouvelle mission : "Festival Jazz aux Oudayas"', time: 'Il y a 2h' },
  { type: 'application', message: 'Votre candidature a été acceptée', time: 'Il y a 5h' },
  { type: 'message', message: 'Nouveau message de Live Nation Maroc', time: 'Hier' },
  { type: 'review', message: 'Nouvel avis 5 étoiles sur votre profil', time: 'Il y a 2 jours' },
]

export function Dashboard() {
  const { user, isAuthenticated } = useAuthStore()

  if (!isAuthenticated || !user) return null

  const userActions = quickActions[user.userType as keyof typeof quickActions] || quickActions.TECHNICIAN
  const userStats = stats[user.userType as keyof typeof stats] || stats.TECHNICIAN

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const getUserTypeLabel = (type: string) => {
    switch (type) {
      case 'TECHNICIAN':
        return 'Technicien du Spectacle'
      case 'AGENCY':
        return 'Agence de Production'
      case 'ORGANIZER':
        return 'Organisateur d\'Événements'
      case 'PROVIDER':
        return 'Prestataire Technique'
      default:
        return type
    }
  }

  return (
    <section id="dashboard" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 border-4 border-background shadow-lg">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="text-xl bg-gradient-to-br from-orange-500 to-red-600 text-white">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-2xl font-bold">Bonjour, {user.name} 👋</h2>
              <p className="text-muted-foreground">{getUserTypeLabel(user.userType)} • {user.city || 'Maroc'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Bell className="h-4 w-4" />
              Notifications
              <Badge className="ml-1">3</Badge>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {userStats.map((stat, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full bg-muted ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Actions rapides</CardTitle>
                <CardDescription>Gérez votre activité en quelques clics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {userActions.map((action, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="h-auto py-4 justify-start gap-3"
                      asChild
                    >
                      <Link href={action.href}>
                        <div className="p-2 rounded-lg bg-orange-100">
                          <action.icon className="h-4 w-4 text-orange-600" />
                        </div>
                        <span>{action.label}</span>
                      </Link>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Missions/Activities */}
            <Card className="mt-6">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">
                    {user.userType === 'TECHNICIAN' ? 'Missions recommandées' : 'Dernières missions publiées'}
                  </CardTitle>
                  <Button variant="ghost" size="sm" className="gap-1" asChild>
                    <Link href="#missions">
                      Voir tout <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { title: 'Festival Gnaoua Essaouira', company: 'Festival Gnaoua', location: 'Essaouira', dates: '20-25 Juin' },
                    { title: 'Concert Olympia Casablanca', company: 'Live Nation Maroc', location: 'Casablanca', dates: '1-3 Juin' },
                    { title: 'Soirée VIP La Mamounia', company: 'La Mamounia', location: 'Marrakech', dates: '15 Mai' },
                  ].map((mission, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
                      <div>
                        <p className="font-medium">{mission.title}</p>
                        <p className="text-sm text-muted-foreground">{mission.company} • {mission.location}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary">{mission.dates}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Profile Completion */}
            <Card className="border-orange-200 bg-orange-50/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Star className="h-4 w-4 text-orange-500" />
                  Complétude du profil
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span>Votre profil est complet à</span>
                    <span className="font-bold text-orange-600">75%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full" style={{ width: '75%' }} />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Ajoutez vos compétences et votre portfolio pour améliorer votre visibilité.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Activité récente</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="p-2 rounded-full bg-muted">
                        {activity.type === 'mission' && <Briefcase className="h-3 w-3" />}
                        {activity.type === 'application' && <CheckCircle className="h-3 w-3" />}
                        {activity.type === 'message' && <MessageSquare className="h-3 w-3" />}
                        {activity.type === 'review' && <Star className="h-3 w-3" />}
                      </div>
                      <div>
                        <p className="text-sm">{activity.message}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Messages Preview */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Messages</CardTitle>
                  <Badge>2 nouveaux</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: 'Festival Gnaoua', message: 'Bonjour, votre profil nous intéresse...', time: '2h' },
                    { name: 'Live Nation Maroc', message: 'Merci pour votre candidature...', time: '5h' },
                  ].map((msg, index) => (
                    <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted cursor-pointer">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs bg-gradient-to-br from-orange-500 to-red-600 text-white">
                          {msg.name.slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{msg.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{msg.message}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{msg.time}</span>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" className="w-full mt-3" asChild>
                  <Link href="#">Voir tous les messages</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
