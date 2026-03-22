'use client'

import React from 'react'
import { useThemeStore, getCurrentThemeColors } from '@/store/theme-store'

// Hook to use theme colors in components
export function useThemeColors() {
  const { theme } = useThemeStore()
  return getCurrentThemeColors(theme)
}

// HOC to wrap components with theme
export function withTheme<P extends object>(
  Component: React.ComponentType<P & { themeColors: ReturnType<typeof getCurrentThemeColors> }>
) {
  return function ThemedComponent(props: P) {
    const themeColors = useThemeColors()
    return <Component {...props} themeColors={themeColors} />
  }
}
