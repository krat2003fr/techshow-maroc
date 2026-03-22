'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Check, Palette } from 'lucide-react'

export const colorThemes = [
  {
    id: 'amber',
    name: 'Ambre Maroc',
    description: 'Chaleureux et authentique',
    primary: 'from-amber-500 to-orange-600',
    primaryHover: 'hover:from-amber-600 hover:to-orange-700',
    bgLight: 'bg-amber-50',
    textPrimary: 'text-amber-600',
    border: 'border-amber-200',
    gradient: 'bg-gradient-to-r from-amber-500 to-orange-600',
    badge: 'bg-amber-100 text-amber-800',
    star: 'fill-amber-500 text-amber-500',
  },
  {
    id: 'ocean',
    name: 'Océan Bleu',
    description: 'Professionnel et rafraîchissant',
    primary: 'from-blue-500 to-cyan-600',
    primaryHover: 'hover:from-blue-600 hover:to-cyan-700',
    bgLight: 'bg-blue-50',
    textPrimary: 'text-blue-600',
    border: 'border-blue-200',
    gradient: 'bg-gradient-to-r from-blue-500 to-cyan-600',
    badge: 'bg-blue-100 text-blue-800',
    star: 'fill-blue-500 text-blue-500',
  },
  {
    id: 'violet',
    name: 'Violet Spectacle',
    description: 'Créatif et élégant',
    primary: 'from-violet-500 to-purple-600',
    primaryHover: 'hover:from-violet-600 hover:to-purple-700',
    bgLight: 'bg-violet-50',
    textPrimary: 'text-violet-600',
    border: 'border-violet-200',
    gradient: 'bg-gradient-to-r from-violet-500 to-purple-600',
    badge: 'bg-violet-100 text-violet-800',
    star: 'fill-violet-500 text-violet-500',
  },
  {
    id: 'emerald',
    name: 'Émeraude',
    description: 'Nature et croissance',
    primary: 'from-emerald-500 to-teal-600',
    primaryHover: 'hover:from-emerald-600 hover:to-teal-700',
    bgLight: 'bg-emerald-50',
    textPrimary: 'text-emerald-600',
    border: 'border-emerald-200',
    gradient: 'bg-gradient-to-r from-emerald-500 to-teal-600',
    badge: 'bg-emerald-100 text-emerald-800',
    star: 'fill-emerald-500 text-emerald-500',
  },
  {
    id: 'rose',
    name: 'Rose Festival',
    description: 'Vibrant et festif',
    primary: 'from-rose-500 to-pink-600',
    primaryHover: 'hover:from-rose-600 hover:to-pink-700',
    bgLight: 'bg-rose-50',
    textPrimary: 'text-rose-600',
    border: 'border-rose-200',
    gradient: 'bg-gradient-to-r from-rose-500 to-pink-600',
    badge: 'bg-rose-100 text-rose-800',
    star: 'fill-rose-500 text-rose-500',
  },
  {
    id: 'slate',
    name: 'Ardoise Pro',
    description: 'Sobre et professionnel',
    primary: 'from-slate-600 to-gray-700',
    primaryHover: 'hover:from-slate-700 hover:to-gray-800',
    bgLight: 'bg-slate-50',
    textPrimary: 'text-slate-600',
    border: 'border-slate-200',
    gradient: 'bg-gradient-to-r from-slate-600 to-gray-700',
    badge: 'bg-slate-100 text-slate-800',
    star: 'fill-slate-500 text-slate-500',
  },
  {
    id: 'sunset',
    name: 'Coucher de Soleil',
    description: 'Chaud et inspirant',
    primary: 'from-orange-500 to-red-600',
    primaryHover: 'hover:from-orange-600 hover:to-red-700',
    bgLight: 'bg-orange-50',
    textPrimary: 'text-orange-600',
    border: 'border-orange-200',
    gradient: 'bg-gradient-to-r from-orange-500 to-red-600',
    badge: 'bg-orange-100 text-orange-800',
    star: 'fill-orange-500 text-orange-500',
  },
  {
    id: 'indigo',
    name: 'Indigo Nuit',
    description: 'Mystérieux et sophistiqué',
    primary: 'from-indigo-500 to-blue-600',
    primaryHover: 'hover:from-indigo-600 hover:to-blue-700',
    bgLight: 'bg-indigo-50',
    textPrimary: 'text-indigo-600',
    border: 'border-indigo-200',
    gradient: 'bg-gradient-to-r from-indigo-500 to-blue-600',
    badge: 'bg-indigo-100 text-indigo-800',
    star: 'fill-indigo-500 text-indigo-500',
  },
]

interface ThemeSelectorProps {
  currentTheme: string
  onThemeChange: (themeId: string) => void
}

export function ThemeSelector({ currentTheme, onThemeChange }: ThemeSelectorProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {colorThemes.map((theme) => (
        <Card
          key={theme.id}
          className={`cursor-pointer transition-all hover:shadow-lg ${
            currentTheme === theme.id ? 'ring-2 ring-offset-2 ring-primary' : ''
          }`}
          onClick={() => onThemeChange(theme.id)}
        >
          <CardContent className="p-4">
            {/* Color Preview */}
            <div className={`h-16 rounded-lg ${theme.gradient} mb-4 relative overflow-hidden`}>
              {currentTheme === theme.id && (
                <div className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md">
                  <Check className="h-4 w-4 text-green-600" />
                </div>
              )}
              {/* Decorative elements */}
              <div className="absolute bottom-0 left-0 right-0 h-6 bg-white/10" />
            </div>
            
            {/* Theme Info */}
            <h3 className="font-semibold text-sm">{theme.name}</h3>
            <p className="text-xs text-muted-foreground mt-1">{theme.description}</p>
            
            {/* Sample Elements */}
            <div className="flex items-center justify-between mt-3">
              <div className={`px-2 py-1 rounded text-xs ${theme.badge}`}>
                Badge
              </div>
              <span className={`text-sm font-bold ${theme.textPrimary}`}>
                1500 MAD
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

// Hook pour gérer le thème
export function useTheme(defaultTheme: string = 'amber') {
  const [theme, setTheme] = useState(defaultTheme)

  const currentTheme = colorThemes.find(t => t.id === theme) || colorThemes[0]

  return {
    theme,
    setTheme,
    currentTheme,
    themes: colorThemes,
  }
}

// Composant de section pour afficher les thèmes
export function ThemeShowcase() {
  const [selectedTheme, setSelectedTheme] = useState('amber')

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted mb-4">
            <Palette className="h-4 w-4" />
            Personnalisation
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Choisissez votre style
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Sélectionnez le thème de couleurs qui correspond le mieux à votre identité. 
            Cliquez sur un thème pour le prévisualiser.
          </p>
        </div>

        <ThemeSelector currentTheme={selectedTheme} onThemeChange={setSelectedTheme} />

        {/* Preview Card */}
        <div className="mt-12 max-w-md mx-auto">
          <Card className="overflow-hidden">
            <div className={`h-2 ${colorThemes.find(t => t.id === selectedTheme)?.gradient}`} />
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className={`h-12 w-12 rounded-lg ${colorThemes.find(t => t.id === selectedTheme)?.gradient} flex items-center justify-center`}>
                  <span className="text-white font-bold">TS</span>
                </div>
                <div>
                  <h3 className="font-bold">Karim Benani</h3>
                  <p className="text-sm text-muted-foreground">Chef Électricien</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <svg className={`h-4 w-4 ${colorThemes.find(t => t.id === selectedTheme)?.star}`} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  <span className="font-semibold">4.9</span>
                </div>
                <span className={`font-bold ${colorThemes.find(t => t.id === selectedTheme)?.textPrimary}`}>
                  1500 MAD/jour
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
