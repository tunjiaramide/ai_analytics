import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const propertyId = searchParams.get('propertyId')

  if (!propertyId) {
    return NextResponse.json({ error: 'Property ID is required' }, { status: 400 })
  }

  try {
    const analytics = await getAnalyticsData(propertyId)
    return NextResponse.json(analytics)
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return NextResponse.json({ error: 'Failed to fetch analytics data' }, { status: 500 })
  }
}

async function getAnalyticsData(propertyId: string) {
  return {
    visitors: 24563,
    pageViews: 156789,
    bounceRate: 42.3,
    avgSessionDuration: '3m 24s',
    trafficSources: [
      { source: 'Organic Search', value: 45 },
      { source: 'Direct', value: 25 },
      { source: 'Social Media', value: 20 },
      { source: 'Referral', value: 10 },
    ],
    topPages: [
      { page: '/home', views: 8234 },
      { page: '/products', views: 5678 },
      { page: '/about', views: 3456 },
      { page: '/contact', views: 2345 },
    ],
    dailyTraffic: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      visitors: Math.floor(Math.random() * 1000) + 500,
    })),
  }
}