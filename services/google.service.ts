import { GoogleProperty } from '@/types/analytics'

export class GoogleService {
  async getProperties(): Promise<GoogleProperty[]> {
    try {
      const response = await fetch('/api/google/properties')
      if (!response.ok) {
        throw new Error('Failed to fetch properties')
      }
      const data = await response.json()
      return data.properties
    } catch (error) {
      console.error('Error fetching Google properties:', error)
      throw error
    }
  }

  async connectProperty(propertyId: string, credentials: any): Promise<{ success: boolean; message: string }> {
    try {
      const response = await fetch('/api/google/properties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          propertyId,
          credentials,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to connect to property')
      }

      return await response.json()
    } catch (error) {
      console.error('Error connecting to Google property:', error)
      throw error
    }
  }

  async disconnectProperty(propertyId: string): Promise<void> {
    try {
      const response = await fetch(`/api/google/properties/${propertyId}/disconnect`, {
        method: 'POST',
      })

      if (!response.ok) {
        throw new Error('Failed to disconnect property')
      }
    } catch (error) {
      console.error('Error disconnecting Google property:', error)
      throw error
    }
  }

  async testConnection(propertyId: string): Promise<{ connected: boolean; message: string }> {
    try {
      const response = await fetch(`/api/google/properties/${propertyId}/test`, {
        method: 'POST',
      })

      if (!response.ok) {
        throw new Error('Failed to test connection')
      }

      return await response.json()
    } catch (error) {
      console.error('Error testing Google connection:', error)
      throw error
    }
  }

  async getRealTimeData(propertyId: string): Promise<any> {
    try {
      const response = await fetch(`/api/google/properties/${propertyId}/realtime`)
      if (!response.ok) {
        throw new Error('Failed to fetch real-time data')
      }
      return await response.json()
    } catch (error) {
      console.error('Error fetching real-time data:', error)
      throw error
    }
  }

  async getCustomReports(propertyId: string, reportConfig: any): Promise<any> {
    try {
      const response = await fetch(`/api/google/properties/${propertyId}/reports`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reportConfig),
      })

      if (!response.ok) {
        throw new Error('Failed to generate custom report')
      }

      return await response.json()
    } catch (error) {
      console.error('Error generating custom report:', error)
      throw error
    }
  }
}