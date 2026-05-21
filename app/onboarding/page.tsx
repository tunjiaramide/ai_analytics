export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to AI Analytics</h1>
          <p className="text-xl text-gray-600">Let's set up your analytics dashboard</p>
        </div>

        <div className="space-y-6">
          <div className="flex items-center space-x-4 p-6 bg-blue-50 rounded-lg">
            <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">1</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Connect Google Analytics</h3>
              <p className="text-gray-600">Link your Google Analytics account to get started</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 p-6 bg-green-50 rounded-lg">
            <div className="flex-shrink-0 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">2</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Configure AI Insights</h3>
              <p className="text-gray-600">Set up your AI preferences and analysis goals</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 p-6 bg-purple-50 rounded-lg">
            <div className="flex-shrink-0 w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">3</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Explore Your Dashboard</h3>
              <p className="text-gray-600">Discover powerful analytics and insights</p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition">
            Get Started
          </button>
        </div>
      </div>
    </div>
  )
}