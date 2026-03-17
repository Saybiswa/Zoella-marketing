export default function Preloader() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-gray-900 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative mb-8">
          <div className="w-24 h-24 border-8 border-blue-200 border-t-white rounded-full animate-spin mx-auto" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-2xl">IE</span>
            </div>
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Industrial Equipment</h2>
        <p className="text-blue-200 text-lg">Loading...</p>
      </div>
    </div>
  );
}
