export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">AI Analytics Platform</h1>
      <p className="text-xl text-center text-gray-600 mb-8">
        Transform your data insights with AI-powered analytics
      </p>
      <div className="flex justify-center space-x-4">
        <a href="/login" className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition">
          Get Started
        </a>
        <a href="/dashboard" className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition">
          View Demo
        </a>
      </div>
    </div>
  )
}