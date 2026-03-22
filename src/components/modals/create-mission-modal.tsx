'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { X, Plus, Loader2, Calendar, MapPin, DollarSign } from 'lucide-react'
import { toast } from 'sonner'
import { useAuthStore } from '@/store/auth-store'

interface CreateMissionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const skillSuggestions = [
  'Son', 'Lumière', 'Vidéo', 'LED', 'Structure', 'Régie', 'FOH', 'Monitor',
  'Électricité', 'DMX', 'Projection', 'Rigging', 'Scène', 'Logistique', 'Coordination'
]

const moroccanCities = [
  'Casablanca', 'Rabat', 'Marrakech', 'Fès', 'Tanger', 'Agadir', 'Essaouira',
  'Meknès', 'Oujda', 'Kénitra', 'Tétouan', 'El Jadida', 'Safi', 'Mohammedia'
]

export function CreateMissionModal({ open, onOpenChange }: CreateMissionModalProps) {
  const { user } = useAuthStore()
  const [isLoading, setIsLoading] = useState(false)
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [skillInput, setSkillInput] = useState('')

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    city: '',
    startDate: '',
    endDate: '',
    budget: '',
    budgetType: 'daily',
    teamSize: '',
    accommodation: false,
    transport: false,
    meals: false,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSwitchChange = (name: string, checked: boolean) => {
    setFormData((prev) => ({ ...prev, [name]: checked }))
  }

  const addSkill = (skill: string) => {
    if (skill && !selectedSkills.includes(skill)) {
      setSelectedSkills((prev) => [...prev, skill])
    }
    setSkillInput('')
  }

  const removeSkill = (skill: string) => {
    setSelectedSkills((prev) => prev.filter((s) => s !== skill))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setIsLoading(true)

    try {
      const response = await fetch('/api/missions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          requiredSkills: JSON.stringify(selectedSkills),
          ownerId: user.id,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la création')
      }

      toast.success('Mission créée !', {
        description: 'Votre mission a été publiée avec succès.',
      })

      // Reset form
      setFormData({
        title: '',
        description: '',
        location: '',
        city: '',
        startDate: '',
        endDate: '',
        budget: '',
        budgetType: 'daily',
        teamSize: '',
        accommodation: false,
        transport: false,
        meals: false,
      })
      setSelectedSkills([])
      onOpenChange(false)
    } catch (error: any) {
      toast.error('Erreur', { description: error.message })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">Publier une nouvelle mission</DialogTitle>
          <DialogDescription>
            Décrivez votre besoin pour trouver les meilleurs techniciens au Maroc.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Titre de la mission *</Label>
            <Input
              id="title"
              name="title"
              placeholder="Ex: Chef Électricien - Festival Gnaoua"
              value={formData.title}
              onChange={handleInputChange}
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Décrivez la mission, les responsabilités, les exigences..."
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              required
            />
          </div>

          {/* Location */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">Ville *</Label>
              <select
                id="city"
                name="city"
                value={formData.city}
                onChange={(e) => setFormData((prev) => ({ ...prev, city: e.target.value }))}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
                required
              >
                <option value="">Sélectionner une ville</option>
                {moroccanCities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Lieu précis</Label>
              <Input
                id="location"
                name="location"
                placeholder="Ex: Palais des Congrès"
                value={formData.location}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">Date de début *</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="startDate"
                  name="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">Date de fin *</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="endDate"
                  name="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={handleInputChange}
                  className="pl-10"
                  required
                />
              </div>
            </div>
          </div>

          {/* Budget */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="budget">Budget (MAD)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="budget"
                  name="budget"
                  type="number"
                  placeholder="Ex: 1500"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="budgetType">Type de rémunération</Label>
              <select
                id="budgetType"
                name="budgetType"
                value={formData.budgetType}
                onChange={(e) => setFormData((prev) => ({ ...prev, budgetType: e.target.value }))}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                <option value="daily">Par jour</option>
                <option value="fixed">Forfait total</option>
                <option value="negotiable">Négociable</option>
              </select>
            </div>
          </div>

          {/* Team Size */}
          <div className="space-y-2">
            <Label htmlFor="teamSize">Taille de l'équipe recherchée</Label>
            <Input
              id="teamSize"
              name="teamSize"
              type="number"
              placeholder="Ex: 8 techniciens"
              value={formData.teamSize}
              onChange={handleInputChange}
            />
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <Label>Compétences requises</Label>
            <div className="flex flex-wrap gap-2 mb-2">
              {selectedSkills.map((skill) => (
                <Badge key={skill} variant="secondary" className="gap-1">
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="ml-1 hover:text-red-500"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Ajouter une compétence..."
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addSkill(skillInput)
                  }
                }}
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => addSkill(skillInput)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {skillSuggestions
                .filter((s) => !selectedSkills.includes(s))
                .slice(0, 8)
                .map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => addSkill(skill)}
                    className="px-2 py-1 text-xs rounded-full border hover:bg-muted transition-colors"
                  >
                    + {skill}
                  </button>
                ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="space-y-3">
            <Label>Avantages inclus</Label>
            <div className="flex flex-wrap gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <Switch
                  checked={formData.accommodation}
                  onCheckedChange={(checked) => handleSwitchChange('accommodation', checked)}
                />
                <span className="text-sm">Hébergement</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <Switch
                  checked={formData.transport}
                  onCheckedChange={(checked) => handleSwitchChange('transport', checked)}
                />
                <span className="text-sm">Transport</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <Switch
                  checked={formData.meals}
                  onCheckedChange={(checked) => handleSwitchChange('meals', checked)}
                />
                <span className="text-sm">Repas</span>
              </label>
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Publication...
                </>
              ) : (
                'Publier la mission'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
