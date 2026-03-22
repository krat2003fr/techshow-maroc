'use client'

import { useState } from 'react'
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

// Données de démonstration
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

const skillFilters = ['Tous', 'Son', 'Lumière', 'Vidéo', 'LED', 'Structure', 'Régie', 'Rigging', 'Scène']
const cityFilters = ['Toutes', 'Casablanca', 'Rabat', 'Marrakech', 'Tanger', 'Agadir', 'Essaouira']

export function TechniciansSection() {
  const [activeTab, setActiveTab] = useState<'technicians' | 'missions'>('technicians')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSkill, setSelectedSkill] = useState('Tous')
  const [selectedCity, setSelectedCity] = useState('Toutes')
  const [showFilters, setShowFilters] = useState(false)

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

  const filteredMissions = missions.filter((mission) => {
    const matchesSearch = searchQuery === '' || 
      mission.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mission.company.toLowerCase().includes(searchQuery.toLowerCase())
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
    <section id="techniciens" className="py-20 bg-zinc-950 relative">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex gap-2 mb-4">
              <Button
                variant={activeTab === 'technicians' ? 'default' : 'outline'}
                onClick={() => setActiveTab('technicians')}
                className={activeTab === 'technicians' 
                  ? 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-lg shadow-orange-500/25' 
                  : 'border-zinc-700 hover:bg-zinc-800'
                }
              >
                <Users className="h-4 w-4 mr-2" />
                Techniciens
              </Button>
              <Button
                variant={activeTab === 'missions' ? 'default' : 'outline'}
                onClick={() => setActiveTab('missions')}
                className={activeTab === 'missions' 
                  ? 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-lg shadow-orange-500/25' 
                  : 'border-zinc-700 hover:bg-zinc-800'
                }
              >
                <Briefcase className="h-4 w-4 mr-2" />
                Missions
              </Button>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              {activeTab === 'technicians' ? 'Techniciens disponibles' : 'Missions récentes'}
            </h2>
            <p className="text-lg text-zinc-400 max-w-xl mt-2">
              {activeTab === 'technicians' 
                ? 'Découvrez les talents du spectacle marocain. Tous vérifiés et évalués.'
                : 'Des opportunités dans tout le Maroc. Postulez directement aux missions.'}
            </p>
          </div>
          <Button variant="outline" className="gap-2 border-zinc-700 hover:bg-zinc-800" asChild>
            <Link href={`#${activeTab === 'technicians' ? 'techniciens' : 'missions'}`}>
              Voir tout
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="bg-zinc-900/50 rounded-xl p-4 mb-8 border border-zinc-800">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
              <Input
                placeholder={activeTab === 'technicians' 
                  ? 'Rechercher par nom, compétence...' 
                  : 'Rechercher par titre, entreprise...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-zinc-900 border-zinc-700 focus:border-orange-500 text-white placeholder:text-zinc-500"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2 border-zinc-700 hover:bg-zinc-800"
            >
              <Filter className="h-4 w-4" />
              Filtres
              {(selectedSkill !== 'Tous' || selectedCity !== 'Toutes') && (
                <Badge className="ml-1 bg-orange-500">
                  {(selectedSkill !== 'Tous' ? 1 : 0) + (selectedCity !== 'Toutes' ? 1 : 0)}
                </Badge>
              )}
            </Button>
            {(selectedSkill !== 'Tous' || selectedCity !== 'Toutes' || searchQuery) && (
              <Button variant="ghost" onClick={clearFilters} className="gap-2 text-zinc-400 hover:text-white">
                <X className="h-4 w-4" />
                Effacer
              </Button>
            )}
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t border-zinc-800 space-y-4">
              {activeTab === 'technicians' && (
                <div>
                  <p className="text-sm font-medium text-zinc-300 mb-2">Compétences</p>
                  <div className="flex flex-wrap gap-2">
                    {skillFilters.map((skill) => (
                      <Button
                        key={skill}
                        variant={selectedSkill === skill ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedSkill(skill)}
                        className={selectedSkill === skill 
                          ? 'bg-orange-500 hover:bg-orange-600 text-white' 
                          : 'border-zinc-700 hover:bg-zinc-800'
                        }
                      >
                        {skill}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-zinc-300 mb-2">Ville</p>
                <div className="flex flex-wrap gap-2">
                  {cityFilters.map((city) => (
                    <Button
                      key={city}
                      variant={selectedCity === city ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedCity(city)}
                      className={selectedCity === city 
                        ? 'bg-orange-500 hover:bg-orange-600 text-white' 
                        : 'border-zinc-700 hover:bg-zinc-800'
                      }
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
        <p className="text-sm text-zinc-500 mb-4">
          {activeTab === 'technicians' 
            ? `${filteredTechnicians.length} technicien${filteredTechnicians.length > 1 ? 's' : ''} trouvé${filteredTechnicians.length > 1 ? 's' : ''}`
            : `${filteredMissions.length} mission${filteredMissions.length > 1 ? 's' : ''} trouvée${filteredMissions.length > 1 ? 's' : ''}`}
        </p>

        {/* Technicians Grid */}
        {activeTab === 'technicians' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTechnicians.map((tech) => (
              <Card 
                key={tech.id} 
                className="bg-zinc-900/50 border-zinc-800 hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/5 transition-all cursor-pointer group"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start gap-4">
                    <div className="relative">
                      <Avatar className="h-16 w-16 border-2 border-zinc-800 shadow-lg group-hover:scale-105 transition-transform">
                        <AvatarFallback className="text-lg bg-gradient-to-br from-orange-500 to-red-600 text-white">
                          {tech.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      {tech.isAvailable && (
                        <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-green-500 border-2 border-zinc-900 flex items-center justify-center">
                          <CheckCircle className="h-3 w-3 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg text-white">{tech.name}</CardTitle>
                      <CardDescription className="font-medium text-orange-400">
                        {tech.title}
                      </CardDescription>
                      <div className="flex items-center gap-1 text-sm text-zinc-500 mt-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {tech.city}
                        <span className="mx-1">•</span>
                        <span>{tech.experience} ans d'exp.</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-zinc-400 line-clamp-2">{tech.bio}</p>
                  <div className="flex flex-wrap gap-1">
                    {tech.skills.slice(0, 4).map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs bg-zinc-800 text-zinc-300 hover:bg-zinc-700">
                        {skill}
                      </Badge>
                    ))}
                    {tech.skills.length > 4 && (
                      <Badge variant="outline" className="text-xs border-zinc-700 text-zinc-400">
                        +{tech.skills.length - 4}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-orange-400 text-orange-400" />
                      <span className="font-medium text-white">{tech.rating}</span>
                      <span className="text-zinc-500 text-sm">({tech.reviews} avis)</span>
                    </div>
                    <div className="font-bold text-orange-400">
                      {tech.dailyRate} MAD<span className="text-zinc-500 font-normal text-sm">/jour</span>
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
              <Card 
                key={mission.id} 
                className="bg-zinc-900/50 border-zinc-800 hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/5 transition-all cursor-pointer"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg text-white">{mission.title}</CardTitle>
                      <CardDescription className="mt-1 flex items-center gap-2 text-zinc-400">
                        <Briefcase className="h-3.5 w-3.5" />
                        {mission.company}
                      </CardDescription>
                    </div>
                    <Badge className="bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/20">
                      <Sparkles className="h-3 w-3 mr-1" />
                      Ouvert
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-zinc-400 line-clamp-2">{mission.description}</p>
                  
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2 text-zinc-400">
                      <MapPin className="h-4 w-4 text-orange-500" />
                      {mission.city}
                    </div>
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Calendar className="h-4 w-4 text-orange-500" />
                      {mission.dates}
                    </div>
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Users className="h-4 w-4 text-orange-500" />
                      Équipe de {mission.teamSize}
                    </div>
                    <div className="flex items-center gap-2 font-semibold text-orange-400">
                      <DollarSign className="h-4 w-4" />
                      {mission.budget}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {mission.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs border-zinc-700 text-zinc-300">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2 text-xs text-zinc-400">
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

                  <div className="pt-2 border-t border-zinc-800 flex items-center justify-between">
                    <Button variant="ghost" size="sm" className="text-zinc-400 hover:text-white">
                      Voir détails
                    </Button>
                    <Button size="sm" className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-lg shadow-orange-500/25">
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
            <h3 className="text-lg font-semibold text-white mb-2">Aucun résultat trouvé</h3>
            <p className="text-zinc-400 mb-4">
              Essayez de modifier vos critères de recherche
            </p>
            <Button variant="outline" onClick={clearFilters} className="border-zinc-700 hover:bg-zinc-800">
              Effacer les filtres
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
