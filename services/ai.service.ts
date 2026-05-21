import { AIResponse, Insight } from '@/types/insights'
import { InsightGenerationRequest } from '@/types/insights'

export class AIService {
  async generateInsights(request: InsightGenerationRequest): Promise<AIResponse> {
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      })

      if (!response.ok) {
        throw new Error('Failed to generate insights')
      }

      return await response.json()
    } catch (error) {
      console.error('Error generating AI insights:', error)
      throw error
    }
  }

  async analyzeTrends(data: any): Promise<Insight[]> {
    const request: InsightGenerationRequest = {
      prompt: 'Analyze trends in the provided analytics data',
      data,
      context: { analysisType: 'trend' }
    }

    const response = await this.generateInsights(request)
    return response.insights.map(insight => ({
      id: Math.random().toString(36).substr(2, 9),
      type: insight.type,
      title: insight.title,
      description: insight.description,
      timestamp: new Date(),
      status: 'active',
      confidence: insight.confidence,
      impact: this.calculateImpact(insight.confidence),
      data: insight,
      userId: 'current-user'
    }))
  }

  async detectAnomalies(data: any): Promise<Insight[]> {
    const request: InsightGenerationRequest = {
      prompt: 'Detect anomalies in the provided analytics data',
      data,
      context: { analysisType: 'anomaly' }
    }

    const response = await this.generateInsights(request)
    return response.insights.map(insight => ({
      id: Math.random().toString(36).substr(2, 9),
      type: insight.type,
      title: insight.title,
      description: insight.description,
      timestamp: new Date(),
      status: 'active',
      confidence: insight.confidence,
      impact: this.calculateImpact(insight.confidence),
      data: insight,
      userId: 'current-user'
    }))
  }

  async generateRecommendations(data: any): Promise<Insight[]> {
    const request: InsightGenerationRequest = {
      prompt: 'Generate actionable recommendations based on analytics data',
      data,
      context: { analysisType: 'recommendation' }
    }

    const response = await this.generateInsights(request)
    return response.insights.map(insight => ({
      id: Math.random().toString(36).substr(2, 9),
      type: insight.type,
      title: insight.title,
      description: insight.description,
      timestamp: new Date(),
      status: 'active',
      confidence: insight.confidence,
      impact: this.calculateImpact(insight.confidence),
      data: insight,
      userId: 'current-user'
    }))
  }

  private calculateImpact(confidence: number): 'high' | 'medium' | 'low' {
    if (confidence >= 0.8) return 'high'
    if (confidence >= 0.6) return 'medium'
    return 'low'
  }

  async getInsightsHistory(userId: string, limit: number = 50) {
    const response = await fetch(`/api/insights/history?userId=${userId}&limit=${limit}`)
    return response.json()
  }

  async dismissInsight(insightId: string) {
    const response = await fetch(`/api/insights/${insightId}/dismiss`, {
      method: 'POST',
    })
    return response.json()
  }

  async resolveInsight(insightId: string) {
    const response = await fetch(`/api/insights/${insightId}/resolve`, {
      method: 'POST',
    })
    return response.json()
  }
}