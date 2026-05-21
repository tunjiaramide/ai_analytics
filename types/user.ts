export interface User {
  id: string
  email: string
  name: string
  image?: string
  role: 'admin' | 'user'
  preferences: {
    aiSensitivity: 'high' | 'medium' | 'low'
    insightFrequency: 'realtime' | 'hourly' | 'daily' | 'weekly'
    notifications: {
      email: boolean
      push: boolean
      insights: boolean
    }
    dataRetention: '30d' | '90d' | '180d' | '1y'
  }
  createdAt: Date
  updatedAt: Date
}