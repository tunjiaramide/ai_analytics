import { useState, useEffect } from 'react'
import { User } from '@/types/user'

export function useUser() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchUser = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch('/api/auth/session')
      if (!response.ok) {
        throw new Error('Failed to fetch user session')
      }

      const sessionData = await response.json()
      if (sessionData?.user) {
        setUser({
          id: sessionData.user.id,
          email: sessionData.user.email,
          name: sessionData.user.name,
          image: sessionData.user.image,
          role: sessionData.user.role || 'user',
          preferences: sessionData.user.preferences || {
            aiSensitivity: 'medium',
            insightFrequency: 'daily',
            notifications: {
              email: true,
              push: false,
              insights: true,
            },
            dataRetention: '90d',
          },
          createdAt: new Date(sessionData.user.createdAt || Date.now()),
          updatedAt: new Date(sessionData.user.updatedAt || Date.now()),
        })
      } else {
        setUser(null)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch user')
    } finally {
      setLoading(false)
    }
  }

  const updateUserPreferences = async (preferences: Partial<User['preferences']>) => {
    try {
      const response = await fetch('/api/user/preferences', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ preferences }),
      })

      if (!response.ok) {
        throw new Error('Failed to update user preferences')
      }

      const updatedUser = await response.json()
      setUser(updatedUser)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update preferences')
    }
  }

  const signOut = async () => {
    try {
      await fetch('/api/auth/signout', { method: 'POST' })
      setUser(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to sign out')
    }
  }

  useEffect(() => {
    fetchUser()
  }, [])

  return {
    user,
    loading,
    error,
    updateUserPreferences,
    signOut,
    refetch: fetchUser,
  }
}