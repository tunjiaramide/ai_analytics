export interface GoogleAnalyticsData {
  visitors: number
  pageViews: number
  bounceRate: number
  avgSessionDuration: string
  trafficSources: Array<{
    source: string
    value: number
  }>
  topPages: Array<{
    page: string
    views: number
  }>
  dailyTraffic: Array<{
    date: string
    visitors: number
  }>
}

export interface AIInsight {
  type: 'pattern' | 'anomaly' | 'opportunity' | 'trend'
  title: string
  description: string
  confidence: number
  recommendations: string[]
}

export interface AIResponse {
  insights: AIInsight[]
  metadata: {
    timestamp: string
    dataPoints: number
    model: string
  }
}

export interface User {
  id: string
  email: string
  name: string
  image?: string
  role: 'admin' | 'user'
  createdAt: Date
  updatedAt: Date
}

export interface GoogleProperty {
  id: string
  name: string
  url: string
  status: 'connected' | 'disconnected'
  lastConnected?: string
}