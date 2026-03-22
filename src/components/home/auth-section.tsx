'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { useAuthStore, UserType } from '@/store/auth-store'
import { toast } from 'sonner'
import { Loader2, CheckCircle2, Building2 } from 'lucide-react'

const userTypes = [
  { value: 'TECHNICIAN', label: 'Technicien', description: 'Je cherche des missions', icon: '👷' },
  { value: 'AGENCY', label: 'Agence de Production', description: 'Je recrute des techniciens', icon: '🎬' },
  { value: 'ORGANIZER', label: 'Organisateur', description: 'J\'organise des événements', icon: '🎪' },
  { value: 'PROVIDER', label: 'Prestataire', description: 'Je loue du matériel', icon: '📦' },
]

export function AuthSection() {
  const { login } = useAuthStore()
  const [isLoading, setIsLoading] = useState(false)
  const [selectedType, setSelectedType] = useState<UserType>('TECHNICIAN')
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  
  // Register form state
  const [registerName, setRegisterName] = useState('')
  const [registerEmail, setRegisterEmail] = useState('')
  const [registerPassword, setRegisterPassword] = useState('')
  const [registerCity, setRegisterCity] = useState('')
  const [registerPhone, setRegisterPhone] = useState('')
  const [companyName, setCompanyName] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erreur de connexion')
      }

      login(data.user)
      toast.success('Connexion réussie !', {
        description: `Bienvenue ${data.user.name}`,
      })
      
      // Reset form
      setLoginEmail('')
      setLoginPassword('')
    } catch (error: any) {
      toast.error('Erreur de connexion', {
        description: error.message,
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: registerEmail,
          password: registerPassword,
          name: registerName,
          userType: selectedType,
          city: registerCity,
          phone: registerPhone,
          companyName: companyName || registerName,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de l\'inscription')
      }

      login(data.user)
      toast.success('Inscription réussie !', {
        description: `Bienvenue ${data.user.name} ! Votre compte a été créé.`,
      })
      
      // Reset form
      setRegisterName('')
      setRegisterEmail('')
      setRegisterPassword('')
      setRegisterCity('')
      setRegisterPhone('')
      setCompanyName('')
    } catch (error: any) {
      toast.error('Erreur d\'inscription', {
        description: error.message,
      })
    } finally {
      setIsLoading(false)
    }
  }

  const isCompany = selectedType === 'AGENCY' || selectedType === 'ORGANIZER' || selectedType === 'PROVIDER'

  return (
    <section id="connexion" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Rejoignez la communauté
            </h2>
            <p className="text-lg text-muted-foreground">
              Créez votre compte gratuit et commencez à connecter avec les professionnels du spectacle au Maroc.
            </p>
          </div>

          <Card className="shadow-xl border-2">
            <Tabs defaultValue="register" className="w-full">
              <CardHeader className="pb-0">
                <TabsList className="grid w-full grid-cols-2 h-12">
                  <TabsTrigger value="register" className="text-base">Inscription</TabsTrigger>
                  <TabsTrigger value="login" className="text-base">Connexion</TabsTrigger>
                </TabsList>
              </CardHeader>

              <CardContent className="pt-6">
                <TabsContent value="register" className="space-y-6">
                  <form onSubmit={handleRegister} className="space-y-4">
                    {/* User Type Selection */}
                    <div className="space-y-3">
                      <Label className="text-base">Je suis...</Label>
                      <RadioGroup
                        value={selectedType}
                        onValueChange={(value) => setSelectedType(value as UserType)}
                        className="grid grid-cols-2 gap-3"
                      >
                        {userTypes.map((type) => (
                          <div key={type.value}>
                            <RadioGroupItem
                              value={type.value}
                              id={type.value}
                              className="peer sr-only"
                            />
                            <Label
                              htmlFor={type.value}
                              className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-amber-500 peer-data-[state=checked]:bg-amber-50 cursor-pointer transition-all"
                            >
                              <span className="text-2xl mb-2">{type.icon}</span>
                              <span className="font-semibold text-sm">{type.label}</span>
                              <span className="text-xs text-muted-foreground text-center mt-1">
                                {type.description}
                              </span>
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="register-name">
                          {isCompany ? 'Nom du contact' : 'Nom complet'} *
                        </Label>
                        <Input
                          id="register-name"
                          placeholder={isCompany ? 'Votre nom' : 'Prénom et nom'}
                          value={registerName}
                          onChange={(e) => setRegisterName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="register-city">Ville *</Label>
                        <Input
                          id="register-city"
                          placeholder="Casablanca, Rabat, Marrakech..."
                          value={registerCity}
                          onChange={(e) => setRegisterCity(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    {isCompany && (
                      <div className="space-y-2">
                        <Label htmlFor="company-name">
                          <div className="flex items-center gap-2">
                            <Building2 className="h-4 w-4" />
                            Nom de l'entreprise / organisation
                          </div>
                        </Label>
                        <Input
                          id="company-name"
                          placeholder="Nom de votre entreprise"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                        />
                      </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="register-email">Email *</Label>
                        <Input
                          id="register-email"
                          type="email"
                          placeholder="votre@email.com"
                          value={registerEmail}
                          onChange={(e) => setRegisterEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="register-phone">Téléphone</Label>
                        <Input
                          id="register-phone"
                          type="tel"
                          placeholder="+212 6XX XX XX XX"
                          value={registerPhone}
                          onChange={(e) => setRegisterPhone(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="register-password">Mot de passe *</Label>
                      <Input
                        id="register-password"
                        type="password"
                        placeholder="Minimum 6 caractères"
                        value={registerPassword}
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        required
                        minLength={6}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 h-12 text-base"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Inscription en cours...
                        </>
                      ) : (
                        'Créer mon compte gratuitement'
                      )}
                    </Button>
                  </form>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span>Profil gratuit</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span>Toutes les fonctionnalités</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span>Pas de frais cachés</span>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="login" className="space-y-6">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="login-email">Email</Label>
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="votre@email.com"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="login-password">Mot de passe</Label>
                      <Input
                        id="login-password"
                        type="password"
                        placeholder="••••••••"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        required
                      />
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-gray-300" />
                        <span>Se souvenir de moi</span>
                      </label>
                      <a href="#" className="text-amber-600 hover:underline">
                        Mot de passe oublié ?
                      </a>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 h-12 text-base"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Connexion en cours...
                        </>
                      ) : (
                        'Se connecter'
                      )}
                    </Button>
                  </form>
                </TabsContent>
              </CardContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </section>
  )
}
