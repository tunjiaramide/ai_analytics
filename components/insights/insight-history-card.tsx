'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react'

export function InsightHistoryCard() {
  const insights = [
    {
      id: 1,
      type: 'pattern',
      title: 'Traffic Surge Detected',
      description: 'Social media campaigns driving 40% increase in visitors',
      timestamp: '2 hours ago',
      status: 'active',
      confidence: 0.85,
      impact: 'high',
    },
    {
      id: 2,
      type: 'anomaly',
      title: 'Mobile Bounce Rate Spike',
      description: '35% higher bounce rate on mobile devices detected',
      timestamp: '1 day ago',
      status: 'resolved',
      confidence: 0.78,
      impact: 'medium',
    },
    {
      id: 3,
      type: 'opportunity',
      title: 'Content Performance Opportunity',
      description: 'Image-rich posts receive 2.5x more engagement',
      timestamp: '3 days ago',
      status: 'active',
      confidence: 0.92,
      impact: 'high',
    },
    {
      id: 4,
      type: 'trend',
      title: 'Organic Traffic Growth',
      description: 'Consistent growth in organic search traffic',
      timestamp: '1 week ago',
      status: 'active',
      confidence: 0.88,
      impact: 'medium',
    },
  ]

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'pattern': return <TrendingUp className="w-4 h-4" />
      case 'anomaly': return <AlertCircle className="w-4 h-4" />
      case 'opportunity': return <TrendingUp className="w-4 h-4" />
      case 'trend': return <TrendingUp className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'resolved': return <CheckCircle className="w-4 h-4 text-blue-500" />
      default: return <Clock className="w-4 h-4 text-gray-500" />
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'pattern': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'anomaly': return 'bg-red-100 text-red-800 border-red-200'
      case 'opportunity': return 'bg-green-100 text-green-800 border-green-200'
      case 'trend': return 'bg-purple-100 text-purple-800 border-purple-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Insight History</CardTitle>
        <CardDescription>
          Recent AI-generated insights and their status
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {insights.map((insight) => (
            <div key={insight.id} className="p-4 border rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  {getTypeIcon(insight.type)}
                  <h4 className="font-medium text-sm">{insight.title}</h4>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className={getTypeColor(insight.type)}>
                    {insight.type}
                  </Badge>
                  <Badge variant="outline" className={getImpactColor(insight.impact)}>
                    {insight.impact}
                  </Badge>
                  {getStatusIcon(insight.status)}
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">{insight.description}</p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{insight.timestamp}</span>
                <span>Confidence: {(insight.confidence * 100).toFixed(0)}%</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 pt-4 border-t">
          <button className="w-full text-indigo-600 hover:text-indigo-700 font-medium text-sm transition">
            View Full History →
          </button>
        </div>
      </CardContent>
    </Card>
  )
}