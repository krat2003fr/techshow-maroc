import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ThemeId = 'amber' | 'ocean' | 'violet' | 'emerald' | 'rose' | 'slate' | 'sunset' | 'indigo'

interface ThemeColors {
  primary: string
  primaryHover: string
  bgLight: string
  textPrimary: string
  border: string
  gradient: string
  badge: string
  star: string
}

interface ThemeState {
  theme: ThemeId
  setTheme: (theme: ThemeId) => void
}

export const themeColors: Record<ThemeId, ThemeColors> = {
  amber: {
    primary: 'from-amber-500 to-orange-600',
    primaryHover: 'hover:from-amber-600 hover:to-orange-700',
    bgLight: 'bg-amber-50',
    textPrimary: 'text-amber-600',
    border: 'border-amber-200',
    gradient: 'bg-gradient-to-r from-amber-500 to-orange-600',
    badge: 'bg-amber-100 text-amber-800',
    star: 'fill-amber-500 text-amber-500',
  },
  ocean: {
    primary: 'from-blue-500 to-cyan-600',
    primaryHover: 'hover:from-blue-600 hover:to-cyan-700',
    bgLight: 'bg-blue-50',
    textPrimary: 'text-blue-600',
    border: 'border-blue-200',
    gradient: 'bg-gradient-to-r from-blue-500 to-cyan-600',
    badge: 'bg-blue-100 text-blue-800',
    star: 'fill-blue-500 text-blue-500',
  },
  violet: {
    primary: 'from-violet-500 to-purple-600',
    primaryHover: 'hover:from-violet-600 hover:to-purple-700',
    bgLight: 'bg-violet-50',
    textPrimary: 'text-violet-600',
    border: 'border-violet-200',
    gradient: 'bg-gradient-to-r from-violet-500 to-purple-600',
    badge: 'bg-violet-100 text-violet-800',
    star: 'fill-violet-500 text-violet-500',
  },
  emerald: {
    primary: 'from-emerald-500 to-teal-600',
    primaryHover: 'hover:from-emerald-600 hover:to-teal-700',
    bgLight: 'bg-emerald-50',
    textPrimary: 'text-emerald-600',
    border: 'border-emerald-200',
    gradient: 'bg-gradient-to-r from-emerald-500 to-teal-600',
    badge: 'bg-emerald-100 text-emerald-800',
    star: 'fill-emerald-500 text-emerald-500',
  },
  rose: {
    primary: 'from-rose-500 to-pink-600',
    primaryHover: 'hover:from-rose-600 hover:to-pink-700',
    bgLight: 'bg-rose-50',
    textPrimary: 'text-rose-600',
    border: 'border-rose-200',
    gradient: 'bg-gradient-to-r from-rose-500 to-pink-600',
    badge: 'bg-rose-100 text-rose-800',
    star: 'fill-rose-500 text-rose-500',
  },
  slate: {
    primary: 'from-slate-600 to-gray-700',
    primaryHover: 'hover:from-slate-700 hover:to-gray-800',
    bgLight: 'bg-slate-50',
    textPrimary: 'text-slate-600',
    border: 'border-slate-200',
    gradient: 'bg-gradient-to-r from-slate-600 to-gray-700',
    badge: 'bg-slate-100 text-slate-800',
    star: 'fill-slate-500 text-slate-500',
  },
  sunset: {
    primary: 'from-orange-500 to-red-600',
    primaryHover: 'hover:from-orange-600 hover:to-red-700',
    bgLight: 'bg-orange-50',
    textPrimary: 'text-orange-600',
    border: 'border-orange-200',
    gradient: 'bg-gradient-to-r from-orange-500 to-red-600',
    badge: 'bg-orange-100 text-orange-800',
    star: 'fill-orange-500 text-orange-500',
  },
  indigo: {
    primary: 'from-indigo-500 to-blue-600',
    primaryHover: 'hover:from-indigo-600 hover:to-blue-700',
    bgLight: 'bg-indigo-50',
    textPrimary: 'text-indigo-600',
    border: 'border-indigo-200',
    gradient: 'bg-gradient-to-r from-indigo-500 to-blue-600',
    badge: 'bg-indigo-100 text-indigo-800',
    star: 'fill-indigo-500 text-indigo-500',
  },
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'sunset',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'techshow-theme',
    }
  )
)

export function getCurrentThemeColors(theme: ThemeId): ThemeColors {
  return themeColors[theme] || themeColors.amber
}
