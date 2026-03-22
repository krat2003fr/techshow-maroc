import { db } from '@/lib/db'
import { hash, compare } from 'bcryptjs'

const SALT_ROUNDS = 10

export async function hashPassword(password: string): Promise<string> {
  return hash(password, SALT_ROUNDS)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return compare(password, hashedPassword)
}

export async function createUser(data: {
  email: string
  password: string
  name: string
  userType: 'TECHNICIAN' | 'AGENCY' | 'ORGANIZER' | 'PROVIDER'
  phone?: string
  city?: string
}) {
  const hashedPassword = await hashPassword(data.password)
  
  const user = await db.user.create({
    data: {
      email: data.email,
      password: hashedPassword,
      name: data.name,
      userType: data.userType,
      phone: data.phone,
      city: data.city,
    },
  })

  // Create corresponding profile based on user type
  if (data.userType === 'TECHNICIAN') {
    await db.technicianProfile.create({
      data: {
        userId: user.id,
      },
    })
  } else {
    await db.agencyProfile.create({
      data: {
        userId: user.id,
        companyName: data.name,
      },
    })
  }

  return user
}

export async function authenticateUser(email: string, password: string) {
  const user = await db.user.findUnique({
    where: { email },
    include: {
      technicianProfile: {
        include: {
          skills: true,
        },
      },
      agencyProfile: true,
    },
  })

  if (!user) {
    return null
  }

  const isValid = await verifyPassword(password, user.password)
  if (!isValid) {
    return null
  }

  return user
}

export async function getUserById(id: string) {
  return db.user.findUnique({
    where: { id },
    include: {
      technicianProfile: {
        include: {
          skills: true,
          portfolio: true,
          availabilities: true,
        },
      },
      agencyProfile: true,
    },
  })
}
