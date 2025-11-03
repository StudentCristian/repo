'use server'

import { currentUser } from '@clerk/nextjs/server'
import { client } from '@/lib/prisma'

export const onAuthenticateUser = async () => {
  try {
    const user = await currentUser()
    
    if (!user) {
      return { status: 403 }
    }

    const userExist = await client.user.findUnique({
      where: {
        clerkId: user.id,
      },
      // Remover el include problemático por ahora
      // include: {
      //   posts: {
      //     orderBy: {
      //       createdAt: 'desc'
      //     }
      //   }
      // }
    })

    if (userExist) {
      return { status: 200, user: userExist }
    }

    const newUser = await client.user.create({
      data: {
        clerkId: user.id,
        email: user.emailAddresses[0].emailAddress,
        firstName: user.firstName,
        lastName: user.lastName,
        imageUrl: user.imageUrl,
      },
    })

    return { status: 201, user: newUser }
  } catch (error) {
    console.error('Error authenticating user:', error)
    return { status: 500 }
  }
}

export const onGetAuthenticatedUser = async () => {
  try {
    const user = await currentUser()
    
    if (!user) {
      return { status: 403 }
    }

    const userExist = await client.user.findUnique({
      where: {
        clerkId: user.id,
      },
      // Solo incluir posts si los has agregado al schema
      // include: {
      //   posts: {
      //     orderBy: {
      //       createdAt: 'desc'
      //     }
      //   }
      // }
    })

    if (userExist) {
      return { status: 200, user: userExist }
    }

    return { status: 404 }
  } catch (error) {
    console.error('Error getting authenticated user:', error)
    return { status: 500 }
  }
}