'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export function TrafficChart() {
  const data = [
    { date: 'Jan 1', visitors: 400, pageViews: 1200 },
    { date: 'Jan 2', visitors: 600, pageViews: 1800 },
    { date: 'Jan 3', visitors: 800, pageViews: 2400 },
    { date: 'Jan 4', visitors: 500, pageViews: 1500 },
    { date: 'Jan 5', visitors: 900, pageViews: 2700 },
    { date: 'Jan 6', visitors: 700, pageViews: 2100 },
    { date: 'Jan 7', visitors: 1000, pageViews: 3000 },
    { date: 'Jan 8', visitors: 850, pageViews: 2550 },
    { date: 'Jan 9', visitors: 950, pageViews: 2850 },
    { date: 'Jan 10', visitors: 1100, pageViews: 3300 },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Traffic Overview</CardTitle>
        <CardDescription>
          Daily visitors and page views over the last 10 days
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Line 
                type="monotone" 
                dataKey="visitors" 
                stroke="#6366f1" 
                strokeWidth={2}
                dot={{ fill: '#6366f1', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#6366f1', strokeWidth: 2 }}
              />
              <Line 
                type="monotone" 
                dataKey="pageViews" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center space-x-6 mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Visitors</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Page Views</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}