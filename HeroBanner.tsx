export default function HeroBanner() {
  return (
    <div className="bg-gradient-to-r from-rose-700 to-rose-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Your Safety Matters
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-rose-100">
          Professional emergency response system for immediate assistance
        </p>
        <div className="flex justify-center space-x-8 text-lg">
          <div className="flex items-center">
            <span className="text-2xl mr-2">⚡</span>
            <span>Instant Alerts</span>
          </div>
          <div className="flex items-center">
            <span className="text-2xl mr-2">📍</span>
            <span>GPS Location</span>
          </div>
          <div className="flex items-center">
            <span className="text-2xl mr-2">🔒</span>
            <span>Secure & Private</span>
          </div>
        </div>
      </div>
    </div>
  );
}
