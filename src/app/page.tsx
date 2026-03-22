'use client'

import { useState } from 'react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { HeroSection } from '@/components/home/hero-section'
import { FeaturesSection } from '@/components/home/features-section'
import { TechniciansSection } from '@/components/home/technicians-section'
import { AuthSection } from '@/components/home/auth-section'
import { CTASection } from '@/components/home/cta-section'
import { DownloadGuideSection } from '@/components/home/download-guide-section'
import { Dashboard } from '@/components/dashboard/dashboard'
import { CreateMissionModal } from '@/components/modals/create-mission-modal'
import { useAuthStore } from '@/store/auth-store'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export default function Home() {
  const { isAuthenticated, user } = useAuthStore()
  const [showCreateMission, setShowCreateMission] = useState(false)

  const canCreateMission = isAuthenticated && user && user.userType !== 'TECHNICIAN'

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        
        {/* Dashboard for authenticated users */}
        {isAuthenticated && <Dashboard />}
        
        {/* Create Mission Button for agencies/organizers/providers */}
        {canCreateMission && (
          <div className="container mx-auto px-4 py-4">
            <Button
              onClick={() => setShowCreateMission(true)}
              className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 gap-2 shadow-lg shadow-orange-500/25"
            >
              <Plus className="h-4 w-4" />
              Publier une mission
            </Button>
          </div>
        )}
        
        <TechniciansSection />
        <AuthSection />
        <DownloadGuideSection />
        <CTASection />
      </main>
      <Footer />

      {/* Create Mission Modal */}
      <CreateMissionModal 
        open={showCreateMission} 
        onOpenChange={setShowCreateMission} 
      />
    </div>
  )
}
