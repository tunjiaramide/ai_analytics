import { useState, useEffect } from 'react'
import { Insight } from '@/types/insights'
import { AIService } from '@/services/ai.service'

export function useInsights(userId?: string) {
  const [insights, setInsights] = useState<Insight[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const aiService = new AIService()

  const fetchInsights = async () => {
    if (!userId) return

    setLoading(true)
    setError(null)

    try {
      const insightsData = await aiService.getInsightsHistory(userId)
      setInsights(insightsData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch insights')
    } finally {
      setLoading(false)
    }
  }

  const generateNewInsights = async (data: any) => {
    setLoading(true)
    setError(null)

    try {
      const newInsights = await aiService.analyzeTrends(data)
      setInsights(prev => [...newInsights, ...prev])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate insights')
    } finally {
      setLoading(false)
    }
  }

  const dismissInsight = async (insightId: string) => {
    try {
      await aiService.dismissInsight(insightId)
      setInsights(prev => prev.filter(insight => insight.id !== insightId))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to dismiss insight')
    }
  }

  const resolveInsight = async (insightId: string) => {
    try {
      await aiService.resolveInsight(insightId)
      setInsights(prev => 
        prev.map(insight => 
          insight.id === insightId 
            ? { ...insight, status: 'resolved' as const }
            : insight
        )
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resolve insight')
    }
  }

  useEffect(() => {
    if (userId) {
      fetchInsights()
    }
  }, [userId])

  return {
    insights,
    loading,
    error,
    generateNewInsights,
    dismissInsight,
    resolveInsight,
    refreshInsights: fetchInsights,
  }
}