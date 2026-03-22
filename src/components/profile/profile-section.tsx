'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { useAuthStore } from '@/store/auth-store'
import {
  MapPin,
  Phone,
  Mail,
  Calendar,
  Star,
  Briefcase,
  Plus,
  X,
  Edit2,
  Save,
  Camera,
  Clock,
} from 'lucide-react'
import { toast } from 'sonner'

// Demo skills data
const availableSkills = [
  'Son', 'Lumière', 'Vidéo', 'LED', 'Structure', 'Régie', 'FOH', 'Monitor',
  'DMX', 'Art-Net', 'Dante', 'Projection', 'Mapping', 'Resolume', 'Rigging',
  'Scène', 'Logistique', 'Coordination', 'Management', 'Machinerie', 'Électricité'
]

interface ProfileSectionProps {
  userId?: string
}

export function ProfileSection({ userId }: ProfileSectionProps) {
  const { user, updateUser } = useAuthStore()
  const [isEditing, setIsEditing] = useState(false)
  const [skills, setSkills] = useState(['Son', 'Lumière', 'DMX'])
  const [newSkill, setNewSkill] = useState('')
  
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '+212 6XX XX XX XX',
    city: user?.city || 'Casablanca',
    bio: user?.bio || 'Technicien du spectacle passionné avec 8 ans d\'expérience dans les événements live.',
    title: 'Chef Électricien',
    experience: 8,
    dailyRate: 1500,
  })

  const handleSave = async () => {
    try {
      updateUser({
        name: profile.name,
        phone: profile.phone,
        city: profile.city,
        bio: profile.bio,
      })
      
      toast.success('Profil mis à jour !', {
        description: 'Vos informations ont été enregistrées.',
      })
      setIsEditing(false)
    } catch (error) {
      toast.error('Erreur', {
        description: 'Impossible de mettre à jour le profil.',
      })
    }
  }

  const addSkill = (skill: string) => {
    if (skill && !skills.includes(skill)) {
      setSkills([...skills, skill])
    }
    setNewSkill('')
  }

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill))
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  if (!user) return null

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="relative">
                  <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback className="text-2xl bg-gradient-to-br from-orange-500 to-red-600 text-white">
                      {getInitials(profile.name)}
                    </AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <Button
                      size="icon"
                      variant="outline"
                      className="absolute bottom-0 right-0 h-8 w-8 rounded-full"
                    >
                      <Camera className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                
                <h2 className="mt-4 text-xl font-bold">{profile.name}</h2>
                <p className="text-muted-foreground">{profile.title}</p>
                
                <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {profile.city}
                </div>

                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-orange-500 text-orange-500" />
                    <span className="font-semibold">4.9</span>
                  </div>
                  <span className="text-muted-foreground text-sm">(24 avis)</span>
                </div>

                <div className="flex items-center gap-2 mt-2 text-green-600">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-sm font-medium">Disponible</span>
                </div>

                <Separator className="my-4" />

                <div className="w-full space-y-3 text-sm">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span className="truncate">{profile.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>{profile.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Membre depuis Janvier 2024</span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="w-full">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Tarif journalier</span>
                    <span className="font-bold text-orange-600">{profile.dailyRate} MAD</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Expérience</span>
                    <span className="font-semibold">{profile.experience} ans</span>
                  </div>
                </div>

                {!isEditing ? (
                  <Button
                    className="w-full mt-6 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
                    onClick={() => setIsEditing(true)}
                  >
                    <Edit2 className="h-4 w-4 mr-2" />
                    Modifier le profil
                  </Button>
                ) : (
                  <div className="flex gap-2 w-full mt-6">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => setIsEditing(false)}
                    >
                      Annuler
                    </Button>
                    <Button
                      className="flex-1 bg-gradient-to-r from-orange-500 to-red-600"
                      onClick={handleSave}
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Enregistrer
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="about" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="about">À propos</TabsTrigger>
              <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
              <TabsTrigger value="reviews">Avis</TabsTrigger>
              <TabsTrigger value="availability">Disponibilité</TabsTrigger>
            </TabsList>

            <TabsContent value="about" className="space-y-6 mt-6">
              {/* Bio */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Biographie</CardTitle>
                </CardHeader>
                <CardContent>
                  {isEditing ? (
                    <Textarea
                      value={profile.bio}
                      onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                      rows={4}
                      placeholder="Parlez-nous de vous..."
                    />
                  ) : (
                    <p className="text-muted-foreground">{profile.bio}</p>
                  )}
                </CardContent>
              </Card>

              {/* Skills */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Compétences</CardTitle>
                  <CardDescription>Vos domaines d'expertise technique</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="py-1.5 px-3 text-sm"
                      >
                        {skill}
                        {isEditing && (
                          <button
                            onClick={() => removeSkill(skill)}
                            className="ml-2 hover:text-red-500"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        )}
                      </Badge>
                    ))}
                  </div>
                  
                  {isEditing && (
                    <div className="flex gap-2">
                      <Input
                        placeholder="Ajouter une compétence..."
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault()
                            addSkill(newSkill)
                          }
                        }}
                      />
                      <Button variant="outline" onClick={() => addSkill(newSkill)}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  )}

                  {isEditing && (
                    <div className="flex flex-wrap gap-1 mt-3">
                      {availableSkills
                        .filter(s => !skills.includes(s))
                        .slice(0, 10)
                        .map((skill) => (
                          <button
                            key={skill}
                            onClick={() => addSkill(skill)}
                            className="px-2 py-1 text-xs rounded-full border hover:bg-muted transition-colors"
                          >
                            + {skill}
                          </button>
                        ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Experience */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Briefcase className="h-5 w-5" />
                    Expérience professionnelle
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { title: 'Chef Électricien', company: 'Festival Gnaoua', year: '2023', description: 'Gestion de l\'éclairage sur 3 scènes' },
                    { title: 'Technicien Lumière', company: 'Live Nation Maroc', year: '2022', description: 'Tournée nationale - 12 concerts' },
                    { title: 'Électricien Scène', company: 'Olympia Casablanca', year: '2021', description: 'Installations et maintenance' },
                  ].map((exp, index) => (
                    <div key={index} className="flex gap-4 pb-4 border-b last:border-0 last:pb-0">
                      <div className="p-2 rounded-lg bg-orange-100 h-fit">
                        <Briefcase className="h-4 w-4 text-orange-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{exp.title}</h4>
                        <p className="text-sm text-muted-foreground">{exp.company} • {exp.year}</p>
                        <p className="text-sm text-muted-foreground mt-1">{exp.description}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="portfolio" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Portfolio</CardTitle>
                      <CardDescription>Vos réalisations et projets</CardDescription>
                    </div>
                    <Button variant="outline" size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Ajouter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { title: 'Festival Gnaoua 2023', type: 'Festival' },
                      { title: 'Concert Olympia', type: 'Concert' },
                      { title: 'Gala BP 2023', type: 'Événement corporate' },
                      { title: 'Festival Jazz Rabat', type: 'Festival' },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="aspect-video rounded-lg bg-gradient-to-br from-amber-100 to-orange-100 flex flex-col items-center justify-center cursor-pointer hover:shadow-md transition-shadow"
                      >
                        <Camera className="h-8 w-8 text-orange-600 mb-2" />
                        <p className="text-sm font-medium text-center px-2">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.type}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Avis clients</CardTitle>
                  <CardDescription>Ce que disent les employeurs de vous</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: 'Festival Gnaoua', rating: 5, comment: 'Excellent travail, très professionnel. L\'éclairage était parfait sur toutes les scènes.', date: 'Juin 2023' },
                    { name: 'Live Nation Maroc', rating: 5, comment: 'Un technicien fiable et compétent. Je recommande vivement.', date: 'Mai 2023' },
                    { name: 'Olympia Casablanca', rating: 4, comment: 'Travail sérieux et respect des délais.', date: 'Avril 2023' },
                  ].map((review, index) => (
                    <div key={index} className="pb-4 border-b last:border-0 last:pb-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-gradient-to-br from-orange-500 to-red-600 text-white text-xs">
                              {review.name.slice(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">{review.name}</p>
                            <p className="text-xs text-muted-foreground">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < review.rating ? 'fill-orange-500 text-orange-500' : 'text-gray-300'}`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{review.comment}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="availability" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Disponibilités
                  </CardTitle>
                  <CardDescription>Indiquez vos périodes de disponibilité</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-green-800">Disponible</p>
                          <p className="text-sm text-green-600">15 Mai - 30 Juin 2024</p>
                        </div>
                        <Badge className="bg-green-500">Libre</Badge>
                      </div>
                    </div>
                    
                    <div className="p-4 rounded-lg bg-orange-50 border border-orange-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-orange-800">Mission prévue</p>
                          <p className="text-sm text-orange-600">1 - 3 Juin 2024 • Concert Olympia</p>
                        </div>
                        <Badge className="bg-orange-500">Réservé</Badge>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-muted">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Non disponible</p>
                          <p className="text-sm text-muted-foreground">1 - 15 Août 2024</p>
                        </div>
                        <Badge variant="secondary">Indisponible</Badge>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Ajouter une période
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
