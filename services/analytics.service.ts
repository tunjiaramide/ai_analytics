import { GoogleAnalyticsData } from '@/types/analytics'

export class AnalyticsService {
  async getAnalyticsData(propertyId: string): Promise<GoogleAnalyticsData> {
    try {
      const response = await fetch(`/api/analytics?propertyId=${propertyId}`)
      if (!response.ok) {
        throw new Error('Failed to fetch analytics data')
      }
      const data = await response.json()
      return data
    } catch (error) {
      console.error('Error fetching analytics data:', error)
      throw error
    }
  }

  async getTrafficData(propertyId: string, days: number = 30) {
    const response = await fetch(`/api/analytics/traffic?propertyId=${propertyId}&days=${days}`)
    return response.json()
  }

  async getPageViewsData(propertyId: string, days: number = 30) {
    const response = await fetch(`/api/analytics/pageviews?propertyId=${propertyId}&days=${days}`)
    return response.json()
  }

  async getBounceRateData(propertyId: string, days: number = 30) {
    const response = await fetch(`/api/analytics/bounce-rate?propertyId=${propertyId}&days=${days}`)
    return response.json()
  }

  async getTopPages(propertyId: string, limit: number = 10) {
    const response = await fetch(`/api/analytics/top-pages?propertyId=${propertyId}&limit=${limit}`)
    return response.json()
  }

  async getTrafficSources(propertyId: string) {
    const response = await fetch(`/api/analytics/traffic-sources?propertyId=${propertyId}`)
    return response.json()
  }

  async exportData(propertyId: string, format: 'csv' | 'json' | 'pdf') {
    const response = await fetch(`/api/analytics/export?propertyId=${propertyId}&format=${format}`)
    return response.blob()
  }
}