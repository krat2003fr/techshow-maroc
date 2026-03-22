'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  MapPin, Star, Calendar, ArrowRight, Clock, Search, Filter, 
  Briefcase, DollarSign, X, CheckCircle, Users, Sparkles 
} from 'lucide-react'
import Link from 'next/link'
import { useAuthStore } from '@/store/auth-store'

// Données de démonstration enrichies
const technicians = [
  {
    id: '1',
    name: 'Karim Benani',
    title: 'Chef Électricien',
    city: 'Casablanca',
    avatar: null,
    skills: ['Lumière', 'Électricité', 'DMX', 'Art-Net'],
    experience: 8,
    dailyRate: 1500,
    rating: 4.9,
    reviews: 24,
    isAvailable: true,
    bio: 'Spécialiste en éclairage de spectacle depuis 8 ans. Expert en systèmes DMX et Art-Net.'
  },
  {
    id: '2',
    name: 'Fatima Zahra El Amrani',
    title: 'Ingénieure Son',
    city: 'Rabat',
    avatar: null,
    skills: ['Son', 'Mixage', 'FOH', 'Monitor', 'Dante'],
    experience: 6,
    dailyRate: 1400,
    rating: 4.8,
    reviews: 18,
    isAvailable: true,
    bio: 'Ingénieure son confirmée, spécialisée dans les festivals et concerts en plein air.'
  },
  {
    id: '3',
    name: 'Youssef Tazi',
    title: 'Régisseur Général',
    city: 'Marrakech',
    avatar: null,
    skills: ['Régie', 'Coordination', 'Logistique', 'Management'],
    experience: 12,
    dailyRate: 2000,
    rating: 5.0,
    reviews: 32,
    isAvailable: false,
    bio: 'Régisseur général avec plus d\'une décennie d\'expérience sur les grands événements.'
  },
  {
    id: '4',
    name: 'Amina Chakir',
    title: 'Technicienne Vidéo',
    city: 'Casablanca',
    avatar: null,
    skills: ['Vidéo', 'LED', 'Projection', 'Mapping', 'Resolume'],
    experience: 5,
    dailyRate: 1300,
    rating: 4.7,
    reviews: 15,
    isAvailable: true,
    bio: 'Experte en vidéo mapping et écrans LED pour événements et concerts.'
  },
  {
    id: '5',
    name: 'Omar Idrissi',
    title: 'Technicien Structure',
    city: 'Tanger',
    avatar: null,
    skills: ['Structure', 'Rigging', 'Scène', 'Sécurité'],
    experience: 10,
    dailyRate: 1800,
    rating: 4.9,
    reviews: 28,
    isAvailable: true,
    bio: 'Spécialiste en construction de scènes et structures temporaires pour événements.'
  },
  {
    id: '6',
    name: 'Sara Bennani',
    title: 'Chef Machiniste',
    city: 'Agadir',
    avatar: null,
    skills: ['Machinerie', 'Rigging', 'Pendaison', 'Grues'],
    experience: 7,
    dailyRate: 1600,
    rating: 4.8,
    reviews: 21,
    isAvailable: true,
    bio: 'Chef machiniste spécialisée dans les installations complexes et le rigging.'
  },
]

const missions = [
  {
    id: '1',
    title: 'Festival Jazz aux Oudayas',
    company: 'Association Culturelle Rabat',
    location: 'Rabat',
    city: 'Rabat',
    dates: '15-20 Mai 2024',
    budget: '2000 MAD/jour',
    skills: ['Son', 'Lumière'],
    teamSize: 8,
    status: 'PUBLISHED',
    description: 'Festival de jazz en plein air avec 4 scènes et plus de 20 artistes.',
    accommodation: true,
    transport: false,
    meals: true,
  },
  {
    id: '2',
    title: 'Concert Olympia Casablanca',
    company: 'Live Nation Maroc',
    location: 'Casablanca',
    city: 'Casablanca',
    dates: '1-3 Juin 2024',
    budget: '2500 MAD/jour',
    skills: ['Vidéo', 'LED', 'Son'],
    teamSize: 15,
    status: 'PUBLISHED',
    description: 'Série de concerts au complexe Olympia avec production internationale.',
    accommodation: true,
    transport: true,
    meals: true,
  },
  {
    id: '3',
    title: 'Festival Gnaoua Essaouira',
    company: 'Festival Gnaoua',
    location: 'Essaouira',
    city: 'Essaouira',
    dates: '20-25 Juin 2024',
    budget: '1800 MAD/jour',
    skills: ['Régie', 'Structure', 'Son'],
    teamSize: 25,
    status: 'PUBLISHED',
    description: 'Festival mondial de musique Gnaoua - Plus de 500 000 spectateurs attendus.',
    accommodation: true,
    transport: true,
    meals: true,
  },
  {
    id: '4',
    title: 'Gala Annuel - Banque Populaire',
    company: 'Event Production Maroc',
    location: 'Marrakech',
    city: 'Marrakech',
    dates: '10-12 Avril 2024',
    budget: '2200 MAD/jour',
    skills: ['Vidéo', 'Lumière', 'Son'],
    teamSize: 12,
    status: 'PUBLISHED',
    description: 'Gala d\'entreprise prestige avec spectacle et dinner show.',
    accommodation: true,
    transport: true,
    meals: true,
  },
]

const skillFilters = [
  'Tous', 'Son', 'Lumière', 'Vidéo', 'LED', 'Structure', 'Régie', 'Rigging', 'Scène'
]

const cityFilters = [
  'Toutes', 'Casablanca', 'Rabat', 'Marrakech', 'Tanger', 'Agadir', 'Essaouira'
]

export function TechniciansSection() {
  const { isAuthenticated, user } = useAuthStore()
  const [activeTab, setActiveTab] = useState<'technicians' | 'missions'>('technicians')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSkill, setSelectedSkill] = useState('Tous')
  const [selectedCity, setSelectedCity] = useState('Toutes')
  const [showFilters, setShowFilters] = useState(false)

  // Filter technicians
  const filteredTechnicians = technicians.filter((tech) => {
    const matchesSearch = searchQuery === '' || 
      tech.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tech.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tech.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesSkill = selectedSkill === 'Tous' || 
      tech.skills.some(s => s.toLowerCase() === selectedSkill.toLowerCase())
    
    const matchesCity = selectedCity === 'Toutes' || 
      tech.city.toLowerCase() === selectedCity.toLowerCase()

    return matchesSearch && matchesSkill && matchesCity
  })

  // Filter missions
  const filteredMissions = missions.filter((mission) => {
    const matchesSearch = searchQuery === '' || 
      mission.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mission.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mission.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesCity = selectedCity === 'Toutes' || 
      mission.city.toLowerCase() === selectedCity.toLowerCase()

    return matchesSearch && matchesCity
  })

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedSkill('Tous')
    setSelectedCity('Toutes')
  }

  return (
    <section id="techniciens" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex gap-2 mb-4">
              <Button
                variant={activeTab === 'technicians' ? 'default' : 'outline'}
                onClick={() => setActiveTab('technicians')}
                className={activeTab === 'technicians' ? 'bg-gradient-to-r from-amber-500 to-orange-600' : ''}
              >
                <Users className="h-4 w-4 mr-2" />
                Techniciens
              </Button>
              <Button
                variant={activeTab === 'missions' ? 'default' : 'outline'}
                onClick={() => setActiveTab('missions')}
                className={activeTab === 'missions' ? 'bg-gradient-to-r from-amber-500 to-orange-600' : ''}
              >
                <Briefcase className="h-4 w-4 mr-2" />
                Missions
              </Button>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">
              {activeTab === 'technicians' ? 'Techniciens disponibles' : 'Missions récentes'}
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mt-2">
              {activeTab === 'technicians' 
                ? 'Découvrez les talents du spectacle marocain. Tous vérifiés et évalués.'
                : 'Des opportunités dans tout le Maroc. Postulez directement aux missions.'}
            </p>
          </div>
          <Button variant="outline" className="gap-2" asChild>
            <Link href={`#${activeTab === 'technicians' ? 'techniciens' : 'missions'}`}>
              Voir tout
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="bg-background rounded-xl p-4 mb-8 border shadow-sm">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={activeTab === 'technicians' 
                  ? 'Rechercher par nom, compétence...' 
                  : 'Rechercher par titre, entreprise...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2"
            >
              <Filter className="h-4 w-4" />
              Filtres
              {(selectedSkill !== 'Tous' || selectedCity !== 'Toutes') && (
                <Badge variant="secondary" className="ml-1">
                  {(selectedSkill !== 'Tous' ? 1 : 0) + (selectedCity !== 'Toutes' ? 1 : 0)}
                </Badge>
              )}
            </Button>
            {(selectedSkill !== 'Tous' || selectedCity !== 'Toutes' || searchQuery) && (
              <Button variant="ghost" onClick={clearFilters} className="gap-2">
                <X className="h-4 w-4" />
                Effacer
              </Button>
            )}
          </div>

          {/* Filter Options */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t space-y-4">
              {activeTab === 'technicians' && (
                <div>
                  <p className="text-sm font-medium mb-2">Compétences</p>
                  <div className="flex flex-wrap gap-2">
                    {skillFilters.map((skill) => (
                      <Button
                        key={skill}
                        variant={selectedSkill === skill ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedSkill(skill)}
                        className={selectedSkill === skill ? 'bg-amber-500 hover:bg-amber-600' : ''}
                      >
                        {skill}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <p className="text-sm font-medium mb-2">Ville</p>
                <div className="flex flex-wrap gap-2">
                  {cityFilters.map((city) => (
                    <Button
                      key={city}
                      variant={selectedCity === city ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedCity(city)}
                      className={selectedCity === city ? 'bg-amber-500 hover:bg-amber-600' : ''}
                    >
                      {city}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results count */}
        <p className="text-sm text-muted-foreground mb-4">
          {activeTab === 'technicians' 
            ? `${filteredTechnicians.length} technicien${filteredTechnicians.length > 1 ? 's' : ''} trouvé${filteredTechnicians.length > 1 ? 's' : ''}`
            : `${filteredMissions.length} mission${filteredMissions.length > 1 ? 's' : ''} trouvée${filteredMissions.length > 1 ? 's' : ''}`}
        </p>

        {/* Technicians Grid */}
        {activeTab === 'technicians' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTechnicians.map((tech) => (
              <Card key={tech.id} className="hover:shadow-lg transition-all cursor-pointer group border-2 hover:border-amber-200">
                <CardHeader className="pb-2">
                  <div className="flex items-start gap-4">
                    <div className="relative">
                      <Avatar className="h-16 w-16 border-4 border-background shadow-lg group-hover:scale-105 transition-transform">
                        <AvatarImage src={tech.avatar} />
                        <AvatarFallback className="text-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white">
                          {tech.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      {tech.isAvailable && (
                        <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-green-500 border-2 border-background flex items-center justify-center">
                          <CheckCircle className="h-3 w-3 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{tech.name}</CardTitle>
                      <CardDescription className="font-medium text-foreground">
                        {tech.title}
                      </CardDescription>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {tech.city}
                        <span className="mx-1">•</span>
                        <span>{tech.experience} ans d'exp.</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">{tech.bio}</p>
                  <div className="flex flex-wrap gap-1">
                    {tech.skills.slice(0, 4).map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                    {tech.skills.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{tech.skills.length - 4}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                      <span className="font-medium">{tech.rating}</span>
                      <span className="text-muted-foreground text-sm">({tech.reviews} avis)</span>
                    </div>
                    <div className="font-bold text-amber-600">
                      {tech.dailyRate} MAD<span className="text-muted-foreground font-normal text-sm">/jour</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Missions Grid */}
        {activeTab === 'missions' && (
          <div className="grid md:grid-cols-2 gap-6" id="missions">
            {filteredMissions.map((mission) => (
              <Card key={mission.id} className="hover:shadow-lg transition-all cursor-pointer border-2 hover:border-amber-200">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{mission.title}</CardTitle>
                      <CardDescription className="mt-1 flex items-center gap-2">
                        <Briefcase className="h-3.5 w-3.5" />
                        {mission.company}
                      </CardDescription>
                    </div>
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                      <Sparkles className="h-3 w-3 mr-1" />
                      Ouvert
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">{mission.description}</p>
                  
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {mission.city}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {mission.dates}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      Équipe de {mission.teamSize}
                    </div>
                    <div className="flex items-center gap-2 font-semibold text-amber-600">
                      <DollarSign className="h-4 w-4" />
                      {mission.budget}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {mission.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  {/* Benefits */}
                  <div className="flex gap-2 text-xs text-muted-foreground">
                    {mission.accommodation && (
                      <span className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        Hébergement
                      </span>
                    )}
                    {mission.transport && (
                      <span className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        Transport
                      </span>
                    )}
                    {mission.meals && (
                      <span className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        Repas
                      </span>
                    )}
                  </div>

                  <div className="pt-2 border-t flex items-center justify-between">
                    <Button variant="ghost" size="sm">
                      Voir détails
                    </Button>
                    <Button size="sm" className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700">
                      Postuler
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {((activeTab === 'technicians' && filteredTechnicians.length === 0) ||
          (activeTab === 'missions' && filteredMissions.length === 0)) && (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold mb-2">Aucun résultat trouvé</h3>
            <p className="text-muted-foreground mb-4">
              Essayez de modifier vos critères de recherche
            </p>
            <Button variant="outline" onClick={clearFilters}>
              Effacer les filtres
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
