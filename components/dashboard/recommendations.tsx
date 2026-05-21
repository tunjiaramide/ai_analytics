'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Lightbulb, TrendingUp, Target, Zap } from 'lucide-react'

export function Recommendations() {
  const recommendations = [
    {
      type: 'urgent',
      title: 'Mobile Optimization Needed',
      description: 'Mobile bounce rate is 35% higher than desktop',
      icon: Target,
      priority: 'High',
      impact: 'Could improve conversion by 15%',
      action: 'Optimize mobile page load times',
    },
    {
      type: 'opportunity',
      title: 'Social Media Expansion',
      description: 'Social media engagement shows strong growth potential',
      icon: TrendingUp,
      priority: 'Medium',
      impact: 'Could increase traffic by 25%',
      action: 'Increase social media ad budget by 25%',
    },
    {
      type: 'content',
      title: 'Content Enhancement',
      description: 'Image-rich posts perform 2.5x better',
      icon: Lightbulb,
      priority: 'Low',
      impact: 'Could boost engagement by 40%',
      action: 'Add more images to blog posts',
    },
    {
      type: 'performance',
      title: 'Fast Loading Pages',
      description: 'Page load time optimization opportunity',
      icon: Zap,
      priority: 'Medium',
      impact: 'Could reduce bounce rate by 10%',
      action: 'Implement image compression',
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200'
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'Low': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'urgent': return Target
      case 'opportunity': return TrendingUp
      case 'content': return Lightbulb
      case 'performance': return Zap
      default: return Lightbulb
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5" />
          AI Recommendations
        </CardTitle>
        <CardDescription>
          Smart suggestions to improve your analytics performance
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommendations.map((rec, index) => {
            const Icon = getTypeIcon(rec.type)
            return (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <Icon className="w-5 h-5 text-indigo-600" />
                    <h4 className="font-medium">{rec.title}</h4>
                  </div>
                  <Badge variant="outline" className={getPriorityColor(rec.priority)}>
                    {rec.priority}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-500">
                    {rec.impact}
                  </div>
                  <Button size="sm" variant="outline">
                    {rec.action}
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
        <div className="mt-6 pt-4 border-t">
          <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
            Generate More Recommendations
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}