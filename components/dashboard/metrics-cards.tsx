'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, Users, Eye, Clock } from 'lucide-react'

export function MetricsCards() {
  const metrics = [
    {
      title: 'Total Visitors',
      value: '24,563',
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
    },
    {
      title: 'Page Views',
      value: '156,789',
      change: '+8.3%',
      trend: 'up',
      icon: Eye,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Bounce Rate',
      value: '42.3%',
      change: '-2.1%',
      trend: 'down',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      title: 'Avg. Session',
      value: '3m 24s',
      change: '+15.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ]

  const getTrendIcon = (trend: string) => {
    const Icon = trend === 'up' ? TrendingUp : TrendingUp
    const color = trend === 'up' ? 'text-green-500' : 'text-red-500'
    const rotation = trend === 'up' ? '' : 'rotate-180'
    return <Icon className={`w-4 h-4 ${color} ${rotation}`} />
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => {
        const Icon = metric.icon
        return (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                <Icon className={`w-4 h-4 ${metric.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center text-xs text-green-600 mt-1">
                {getTrendIcon(metric.trend)}
                <span className="ml-1">{metric.change}</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">from last month</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}