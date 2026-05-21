'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, Users, Eye, Clock } from 'lucide-react'

export function AISummaryCard() {
  const insights = [
    {
      type: 'traffic',
      title: 'Traffic Surge',
      description: 'Social media campaigns driving 40% increase in visitors',
      impact: 'high',
      trend: 'up',
    },
    {
      type: 'engagement',
      title: 'Mobile Optimization',
      description: '35% higher bounce rate on mobile devices',
      impact: 'medium',
      trend: 'down',
    },
    {
      type: 'content',
      title: 'Content Performance',
      description: 'Image-rich posts receive 2.5x more engagement',
      impact: 'positive',
      trend: 'up',
    },
  ]

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'positive': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'down': return <TrendingUp className="w-4 h-4 text-red-500 rotate-180" />
      default: return null
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="w-5 h-5" />
          AI Insights Summary
        </CardTitle>
        <CardDescription>
          Key insights from your latest analytics data
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {insights.map((insight, index) => (
            <div key={index} className="flex items-start justify-between p-3 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-sm">{insight.title}</h4>
                  <Badge variant="secondary" className={`${getImpactColor(insight.impact)} text-white`}>
                    {insight.impact}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600">{insight.description}</p>
              </div>
              <div className="flex items-center">
                {getTrendIcon(insight.trend)}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t">
          <button className="w-full bg-indigo-50 text-indigo-600 py-2 rounded-lg text-sm font-medium hover:bg-indigo-100 transition">
            View All Insights
          </button>
        </div>
      </CardContent>
    </Card>
  )
}