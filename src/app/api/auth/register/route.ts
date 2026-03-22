import { NextRequest, NextResponse } from 'next/server'
import { createUser } from '@/lib/auth'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, name, userType, phone, city, companyName } = body

    // Validation
    if (!email || !password || !name || !userType) {
      return NextResponse.json(
        { error: 'Tous les champs obligatoires doivent être remplis' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'Un compte existe déjà avec cet email' },
        { status: 400 }
      )
    }

    // Create user
    const user = await createUser({
      email,
      password,
      name,
      userType,
      phone,
      city,
    })

    // Update agency profile with company name if applicable
    if ((userType === 'AGENCY' || userType === 'ORGANIZER' || userType === 'PROVIDER') && companyName) {
      await db.agencyProfile.update({
        where: { userId: user.id },
        data: { companyName },
      })
    }

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        userType: user.userType,
        city: user.city,
        isVerified: user.isVerified,
      },
    })
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de l\'inscription' },
      { status: 500 }
    )
  }
}
