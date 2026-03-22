import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const city = searchParams.get('city')
    const status = searchParams.get('status') || 'PUBLISHED'
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const skip = (page - 1) * limit

    const where: any = {
      status: status as any,
    }

    if (city) {
      where.city = { contains: city, mode: 'insensitive' }
    }

    const missions = await db.mission.findMany({
      where,
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            avatar: true,
            agencyProfile: true,
          },
        },
        applications: {
          select: {
            id: true,
            status: true,
          },
        },
      },
      skip,
      take: limit,
      orderBy: {
        createdAt: 'desc',
      },
    })

    const total = await db.mission.count({ where })

    return NextResponse.json({
      missions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching missions:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des missions' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      title,
      description,
      location,
      city,
      startDate,
      endDate,
      budget,
      budgetType,
      requiredSkills,
      teamSize,
      accommodation,
      transport,
      meals,
      ownerId,
    } = body

    if (!title || !description || !location || !city || !startDate || !endDate || !ownerId) {
      return NextResponse.json(
        { error: 'Tous les champs obligatoires doivent être remplis' },
        { status: 400 }
      )
    }

    const mission = await db.mission.create({
      data: {
        title,
        description,
        location,
        city,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        budget: budget ? parseFloat(budget) : null,
        budgetType,
        requiredSkills,
        teamSize: teamSize ? parseInt(teamSize) : null,
        accommodation: accommodation || false,
        transport: transport || false,
        meals: meals || false,
        ownerId,
        status: 'PUBLISHED',
      },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            avatar: true,
            agencyProfile: true,
          },
        },
      },
    })

    return NextResponse.json({ mission })
  } catch (error) {
    console.error('Error creating mission:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la création de la mission' },
      { status: 500 }
    )
  }
}
