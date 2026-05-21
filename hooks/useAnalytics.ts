import { useState, useEffect } from 'react'
import { GoogleAnalyticsData } from '@/types/analytics'
import { AnalyticsService } from '@/services/analytics.service'

export function useAnalytics(propertyId?: string) {
  const [data, setData] = useState<GoogleAnalyticsData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const analyticsService = new AnalyticsService()

  const fetchAnalytics = async () => {
    if (!propertyId) return

    setLoading(true)
    setError(null)

    try {
      const analyticsData = await analyticsService.getAnalyticsData(propertyId)
      setData(analyticsData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch analytics data')
    } finally {
      setLoading(false)
    }
  }

  const refreshData = () => {
    fetchAnalytics()
  }

  useEffect(() => {
    if (propertyId) {
      fetchAnalytics()
    }
  }, [propertyId])

  return {
    data,
    loading,
    error,
    refreshData,
  }
}