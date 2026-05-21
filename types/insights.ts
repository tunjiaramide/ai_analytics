export interface Insight {
  id: string
  type: 'pattern' | 'anomaly' | 'opportunity' | 'trend'
  title: string
  description: string
  timestamp: Date
  status: 'active' | 'resolved' | 'dismissed'
  confidence: number
  impact: 'high' | 'medium' | 'low'
  data: any
  userId: string
}

export interface InsightFilters {
  type?: string
  status?: string
  impact?: string
  dateRange?: {
    start: Date
    end: Date
  }
}

export interface InsightGenerationRequest {
  prompt: string
  data: any
  context?: any
}