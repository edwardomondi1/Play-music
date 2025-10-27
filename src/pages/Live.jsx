function Live() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-4xl font-bold mb-8 text-center">Live studio </h1>
      <div className="max-w-4xl mx-auto">
        <p className="text-lg mb-6">Watch live performances and News.</p>
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">Live Now</h2>
          <div className="mt-4">
            <div className="w-full h-64 bg-gray-700 flex items-center justify-center rounded-lg">
              <span className="text-gray-400">[ Live studio ]</span>
            </div>
            <div className="mt-4 flex justify-center">
              <button className="px-4 py-2 bg-green-600 rounded-full text-sm font-medium shadow">Go Live</button>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-2">Upcoming Live Events</h3>
            <ul className="list-disc list-inside">
              <li className="mb-2">June 30, 2025 - Acoustic Night with Edu</li>
              <li className="mb-2">July 15, 2025 - Live Concert: Featured Artist</li>
              <li className="mb-2">August 5, 2025 - Jazz Evening with Edward</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Live;
