'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function TopPagesTable() {
  const pages = [
    { page: '/home', views: 8234, change: '+12.5%', visitors: 5234 },
    { page: '/products', views: 5678, change: '+8.3%', visitors: 3678 },
    { page: '/about', views: 3456, change: '+5.2%', visitors: 2456 },
    { page: '/contact', views: 2345, change: '-2.1%', visitors: 1345 },
    { page: '/blog', views: 1987, change: '+15.7%', visitors: 987 },
  ]

  const getChangeColor = (change: string) => {
    if (change.startsWith('+')) return 'text-green-600'
    if (change.startsWith('-')) return 'text-red-600'
    return 'text-gray-600'
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Pages</CardTitle>
        <CardDescription>
          Most visited pages on your website
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {pages.map((page, index) => (
            <div key={index} className="flex items-center justify-between py-3 border-b last:border-b-0">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-indigo-600">{index + 1}</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{page.page}</p>
                  <p className="text-sm text-gray-500">{page.visitors} unique visitors</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium text-gray-900">{page.views.toLocaleString()}</p>
                <p className={`text-sm ${getChangeColor(page.change)}`}>{page.change}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t">
          <button className="w-full text-indigo-600 hover:text-indigo-700 font-medium text-sm transition">
            View All Pages →
          </button>
        </div>
      </CardContent>
    </Card>
  )
}