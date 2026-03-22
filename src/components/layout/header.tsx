'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { useAuthStore } from '@/store/auth-store'
import {
  Menu,
  User,
  Settings,
  LogOut,
  Briefcase,
  Users,
  MessageSquare,
  Bell,
  Search,
  Sparkles,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const navigation = [
  { name: 'Accueil', href: '/' },
  { name: 'Techniciens', href: '#techniciens' },
  { name: 'Missions', href: '#missions' },
  { name: 'Agences', href: '#agences' },
]

export function Header() {
  const { user, isAuthenticated, logout } = useAuthStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const getUserTypeLabel = (type: string) => {
    switch (type) {
      case 'TECHNICIAN':
        return 'Technicien'
      case 'AGENCY':
        return 'Agence'
      case 'ORGANIZER':
        return 'Organisateur'
      case 'PROVIDER':
        return 'Prestataire'
      default:
        return type
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-black/80 backdrop-blur-xl supports-[backdrop-filter]:bg-black/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-red-600 shadow-lg shadow-orange-500/25 group-hover:shadow-orange-500/40 transition-shadow">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold text-white">TechShow</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-red-600 group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-zinc-800">
            <Search className="h-5 w-5" />
          </Button>

          {isAuthenticated && user ? (
            <>
              <Button variant="ghost" size="icon" className="relative text-zinc-400 hover:text-white hover:bg-zinc-800">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-orange-500 text-[10px] text-white flex items-center justify-center font-medium">
                  3
                </span>
              </Button>
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-zinc-800">
                <MessageSquare className="h-5 w-5" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10 border-2 border-zinc-800 hover:border-orange-500 transition-colors">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback className="bg-gradient-to-br from-orange-500 to-red-600 text-white">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-zinc-900 border-zinc-800" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none text-white">{user.name}</p>
                      <p className="text-xs leading-none text-zinc-400">
                        {user.email}
                      </p>
                      <Badge className="w-fit mt-2 bg-orange-500/20 text-orange-400 border border-orange-500/30">
                        {getUserTypeLabel(user.userType)}
                      </Badge>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-zinc-800" />
                  <DropdownMenuItem className="text-zinc-300 hover:text-white hover:bg-zinc-800 focus:bg-zinc-800">
                    <User className="mr-2 h-4 w-4" />
                    <span>Mon Profil</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-zinc-300 hover:text-white hover:bg-zinc-800 focus:bg-zinc-800">
                    <Briefcase className="mr-2 h-4 w-4" />
                    <span>Mes Missions</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-zinc-300 hover:text-white hover:bg-zinc-800 focus:bg-zinc-800">
                    <Users className="mr-2 h-4 w-4" />
                    <span>Mes Candidatures</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-zinc-800" />
                  <DropdownMenuItem className="text-zinc-300 hover:text-white hover:bg-zinc-800 focus:bg-zinc-800">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Paramètres</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-zinc-800" />
                  <DropdownMenuItem onClick={logout} className="text-red-400 hover:text-red-300 hover:bg-zinc-800 focus:bg-zinc-800">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Déconnexion</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Button variant="ghost" asChild className="text-zinc-300 hover:text-white hover:bg-zinc-800">
                <Link href="#connexion">Connexion</Link>
              </Button>
              <Button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40" asChild>
                <Link href="#inscription">Inscription</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-zinc-950 border-zinc-800">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between mb-8">
                <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-red-600">
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-xl font-bold text-white">TechShow</span>
                </Link>
              </div>

              <nav className="flex flex-col gap-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium text-zinc-400 hover:text-white transition-colors py-2"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-3 pt-8">
                {isAuthenticated && user ? (
                  <>
                    <div className="flex items-center gap-3 pb-4 border-b border-zinc-800">
                      <Avatar className="h-12 w-12 border-2 border-zinc-800">
                        <AvatarFallback className="bg-gradient-to-br from-orange-500 to-red-600 text-white">
                          {getInitials(user.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-white">{user.name}</p>
                        <p className="text-sm text-zinc-400">{user.email}</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full justify-start border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800">
                      <User className="mr-2 h-4 w-4" />
                      Mon Profil
                    </Button>
                    <Button variant="outline" className="w-full justify-start border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800">
                      <Settings className="mr-2 h-4 w-4" />
                      Paramètres
                    </Button>
                    <Button variant="destructive" className="w-full justify-start bg-red-600 hover:bg-red-700" onClick={logout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Déconnexion
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" className="w-full border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800" asChild>
                      <Link href="#connexion">Connexion</Link>
                    </Button>
                    <Button className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700" asChild>
                      <Link href="#inscription">Inscription</Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
