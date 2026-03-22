'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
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
  
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  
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
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Erreur de connexion')
      login(data.user)
      toast.success('Connexion réussie !', { description: `Bienvenue ${data.user.name}` })
      setLoginEmail('')
      setLoginPassword('')
    } catch (error: any) {
      toast.error('Erreur de connexion', { description: error.message })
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
      if (!response.ok) throw new Error(data.error || 'Erreur lors de l\'inscription')
      login(data.user)
      toast.success('Inscription réussie !', { description: `Bienvenue ${data.user.name} !` })
      setRegisterName('')
      setRegisterEmail('')
      setRegisterPassword('')
      setRegisterCity('')
      setRegisterPhone('')
      setCompanyName('')
    } catch (error: any) {
      toast.error('Erreur d\'inscription', { description: error.message })
    } finally {
      setIsLoading(false)
    }
  }

  const isCompany = selectedType === 'AGENCY' || selectedType === 'ORGANIZER' || selectedType === 'PROVIDER'

  return (
    <section id="connexion" className="py-20 bg-zinc-950 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-orange-500/10 via-transparent to-transparent rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/20 text-orange-400 text-sm font-medium border border-orange-500/30 mb-6">
              <CheckCircle2 className="h-4 w-4" />
              Rejoignez la communauté
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Créez votre{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                compte gratuit
              </span>
            </h2>
            <p className="text-lg text-zinc-400">
              Connectez-vous avec les professionnels du spectacle au Maroc en quelques clics.
            </p>
          </div>

          <Card className="shadow-2xl border-zinc-800 bg-zinc-900/50 backdrop-blur-sm overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-orange-500 to-red-600" />
            
            <CardContent className="pt-6">
              <Tabs defaultValue="register" className="w-full">
                <TabsList className="grid w-full grid-cols-2 h-12 bg-zinc-800/50 mb-6">
                  <TabsTrigger value="register" className="text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-600 data-[state=active]:text-white">Inscription</TabsTrigger>
                  <TabsTrigger value="login" className="text-base data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-600 data-[state=active]:text-white">Connexion</TabsTrigger>
                </TabsList>

                <TabsContent value="register" className="space-y-6">
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div className="space-y-3">
                      <Label className="text-white text-base">Je suis...</Label>
                      <RadioGroup
                        value={selectedType}
                        onValueChange={(value) => setSelectedType(value as UserType)}
                        className="grid grid-cols-2 gap-3"
                      >
                        {userTypes.map((type) => (
                          <div key={type.value}>
                            <RadioGroupItem value={type.value} id={type.value} className="peer sr-only" />
                            <Label
                              htmlFor={type.value}
                              className="flex flex-col items-center justify-center rounded-xl border-2 border-zinc-700 bg-zinc-900 p-4 hover:bg-zinc-800 peer-data-[state=checked]:border-orange-500 peer-data-[state=checked]:bg-orange-500/10 cursor-pointer transition-all"
                            >
                              <span className="text-2xl mb-2">{type.icon}</span>
                              <span className="font-semibold text-sm text-white">{type.label}</span>
                              <span className="text-xs text-zinc-400 text-center mt-1">{type.description}</span>
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="register-name" className="text-zinc-300">
                          {isCompany ? 'Nom du contact' : 'Nom complet'} *
                        </Label>
                        <Input
                          id="register-name"
                          placeholder={isCompany ? 'Votre nom' : 'Prénom et nom'}
                          value={registerName}
                          onChange={(e) => setRegisterName(e.target.value)}
                          required
                          className="bg-zinc-800 border-zinc-700 focus:border-orange-500 text-white placeholder:text-zinc-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="register-city" className="text-zinc-300">Ville *</Label>
                        <Input
                          id="register-city"
                          placeholder="Casablanca, Rabat..."
                          value={registerCity}
                          onChange={(e) => setRegisterCity(e.target.value)}
                          required
                          className="bg-zinc-800 border-zinc-700 focus:border-orange-500 text-white placeholder:text-zinc-500"
                        />
                      </div>
                    </div>

                    {isCompany && (
                      <div className="space-y-2">
                        <Label htmlFor="company-name" className="text-zinc-300">
                          <div className="flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-orange-400" />
                            Nom de l'entreprise
                          </div>
                        </Label>
                        <Input
                          id="company-name"
                          placeholder="Nom de votre entreprise"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          className="bg-zinc-800 border-zinc-700 focus:border-orange-500 text-white placeholder:text-zinc-500"
                        />
                      </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="register-email" className="text-zinc-300">Email *</Label>
                        <Input
                          id="register-email"
                          type="email"
                          placeholder="votre@email.com"
                          value={registerEmail}
                          onChange={(e) => setRegisterEmail(e.target.value)}
                          required
                          className="bg-zinc-800 border-zinc-700 focus:border-orange-500 text-white placeholder:text-zinc-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="register-phone" className="text-zinc-300">Téléphone</Label>
                        <Input
                          id="register-phone"
                          type="tel"
                          placeholder="+212 6XX XX XX XX"
                          value={registerPhone}
                          onChange={(e) => setRegisterPhone(e.target.value)}
                          className="bg-zinc-800 border-zinc-700 focus:border-orange-500 text-white placeholder:text-zinc-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="register-password" className="text-zinc-300">Mot de passe *</Label>
                      <Input
                        id="register-password"
                        type="password"
                        placeholder="Minimum 6 caractères"
                        value={registerPassword}
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        required
                        minLength={6}
                        className="bg-zinc-800 border-zinc-700 focus:border-orange-500 text-white placeholder:text-zinc-500"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 h-12 text-base shadow-lg shadow-orange-500/25"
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

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-zinc-400">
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
                      <Label htmlFor="login-email" className="text-zinc-300">Email</Label>
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="votre@email.com"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        required
                        className="bg-zinc-800 border-zinc-700 focus:border-orange-500 text-white placeholder:text-zinc-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="login-password" className="text-zinc-300">Mot de passe</Label>
                      <Input
                        id="login-password"
                        type="password"
                        placeholder="••••••••"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        required
                        className="bg-zinc-800 border-zinc-700 focus:border-orange-500 text-white placeholder:text-zinc-500"
                      />
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <label className="flex items-center gap-2 cursor-pointer text-zinc-400">
                        <input type="checkbox" className="rounded border-zinc-600 bg-zinc-800" />
                        <span>Se souvenir de moi</span>
                      </label>
                      <a href="#" className="text-orange-400 hover:text-orange-300 hover:underline">
                        Mot de passe oublié ?
                      </a>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 h-12 text-base shadow-lg shadow-orange-500/25"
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
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
