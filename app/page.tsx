export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-red-50 to-rose-50 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-4">
            L&apos;Agence du Cœur
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-red-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="space-y-6 mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
            Site en construction
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Nous travaillons actuellement sur quelque chose d&apos;extraordinaire. 
            Revenez bientôt pour découvrir notre nouveau site !
          </p>
        </div>

        <div className="flex justify-center space-x-3">
          <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-3 h-3 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-3 h-3 bg-rose-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </main>
  )
}

