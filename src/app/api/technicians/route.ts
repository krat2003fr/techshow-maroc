import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const city = searchParams.get('city')
    const skill = searchParams.get('skill')
    const available = searchParams.get('available')
    const minRate = searchParams.get('minRate')
    const maxRate = searchParams.get('maxRate')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const skip = (page - 1) * limit

    const where: any = {
      userType: 'TECHNICIAN',
      isActive: true,
    }

    if (city) {
      where.city = { contains: city, mode: 'insensitive' }
    }

    const technicians = await db.user.findMany({
      where,
      include: {
        technicianProfile: {
          include: {
            skills: true,
          },
        },
        reviews: {
          select: {
            rating: true,
          },
        },
      },
      skip,
      take: limit,
      orderBy: {
        createdAt: 'desc',
      },
    })

    // Filter by skill if provided
    let filteredTechnicians = technicians
    if (skill) {
      filteredTechnicians = technicians.filter((tech) =>
        tech.technicianProfile?.skills.some((s) =>
          s.name.toLowerCase().includes(skill.toLowerCase())
        )
      )
    }

    // Filter by availability
    if (available === 'true') {
      filteredTechnicians = filteredTechnicians.filter(
        (tech) => tech.technicianProfile?.isAvailable
      )
    }

    // Filter by rate
    if (minRate || maxRate) {
      filteredTechnicians = filteredTechnicians.filter((tech) => {
        const rate = tech.technicianProfile?.dailyRate
        if (!rate) return true
        if (minRate && rate < parseFloat(minRate)) return false
        if (maxRate && rate > parseFloat(maxRate)) return false
        return true
      })
    }

    // Calculate average rating
    const techniciansWithRating = filteredTechnicians.map((tech) => {
      const ratings = tech.reviews.map((r) => r.rating)
      const avgRating =
        ratings.length > 0
          ? ratings.reduce((sum, r) => sum + r, 0) / ratings.length
          : null

      return {
        id: tech.id,
        name: tech.name,
        email: tech.email,
        city: tech.city,
        avatar: tech.avatar,
        bio: tech.bio,
        isVerified: tech.isVerified,
        profile: tech.technicianProfile
          ? {
              title: tech.technicianProfile.title,
              experience: tech.technicianProfile.experience,
              dailyRate: tech.technicianProfile.dailyRate,
              isAvailable: tech.technicianProfile.isAvailable,
              skills: tech.technicianProfile.skills,
            }
          : null,
        rating: avgRating,
        reviewCount: tech.reviews.length,
      }
    })

    const total = await db.user.count({ where })

    return NextResponse.json({
      technicians: techniciansWithRating,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching technicians:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des techniciens' },
      { status: 500 }
    )
  }
}
