export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">AI Insights</h1>
          <p className="text-gray-600 mt-2">Discover patterns and recommendations from your data</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Insights</h2>
              <div className="space-y-4">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-gray-900">Traffic Surge from Social Media</h3>
                    <span className="text-xs text-gray-500">2 hours ago</span>
                  </div>
                  <p className="text-gray-600 mb-3">Your Facebook campaign is driving a 40% increase in referral traffic.</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-blue-600 font-medium">High Impact</span>
                    <span className="text-gray-500">Source: Facebook</span>
                  </div>
                </div>

                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-gray-900">Mobile Optimization Opportunity</h3>
                    <span className="text-xs text-gray-500">1 day ago</span>
                  </div>
                  <p className="text-gray-600 mb-3">Mobile users are experiencing 35% higher bounce rates on product pages.</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-yellow-600 font-medium">Medium Impact</span>
                    <span className="text-gray-500">Source: Mobile Analysis</span>
                  </div>
                </div>

                <div className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-gray-900">Content Performance Pattern</h3>
                    <span className="text-xs text-gray-500">3 days ago</span>
                  </div>
                  <p className="text-gray-600 mb-3">Blog posts with images receive 2.5x more engagement than text-only posts.</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-green-600 font-medium">Positive Trend</span>
                    <span className="text-gray-500">Source: Content Analysis</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">AI Recommendations</h2>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h3 className="font-medium text-green-900 mb-2">✨ Recommended Action</h3>
                  <p className="text-green-700">Increase social media ad spend by 25% to capitalize on the current traffic surge.</p>
                </div>
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-medium text-blue-900 mb-2">🔧 Technical Optimization</h3>
                  <p className="text-blue-700">Optimize mobile page load times to reduce bounce rates.</p>
                </div>
                <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <h3 className="font-medium text-purple-900 mb-2">📈 Content Strategy</h3>
                  <p className="text-purple-700">Create more image-rich content to boost engagement.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Insight Categories</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-blue-900 font-medium">Traffic</span>
                  <span className="text-blue-600 text-sm">12</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-green-900 font-medium">Engagement</span>
                  <span className="text-green-600 text-sm">8</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <span className="text-yellow-900 font-medium">Conversion</span>
                  <span className="text-yellow-600 text-sm">5</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <span className="text-purple-900 font-medium">Technical</span>
                  <span className="text-purple-600 text-sm">7</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">AI Performance</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">Accuracy</span>
                    <span className="text-gray-900 font-medium">94%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">Insights Generated</span>
                    <span className="text-gray-900 font-medium">32</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">User Satisfaction</span>
                    <span className="text-gray-900 font-medium">87%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}