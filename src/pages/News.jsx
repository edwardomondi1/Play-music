function News() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-4xl font-bold mb-8 text-center">Music News</h1>
      <div className="max-w-4xl mx-auto">
        <p className="text-lg mb-6">Stay updated with the latest music news and updates.</p>
        <div className="space-y-6">
          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Latest News</h2>
            <ul className="space-y-4">
              <li className="p-4 bg-gray-900 rounded-md">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-md bg-gradient-to-tr from-yellow-600 to-orange-500 flex items-center justify-center text-xs font-semibold">NEWS</div>
                  <div className="flex-1">
                    <div className="font-medium">New Album Release: Ayra Starr Drops '19 & Dangerous'</div>
                    <div className="text-sm opacity-60 mt-1">Ayra Starr's latest album is making waves in the Kenyan music scene.</div>
                    <div className="text-xs opacity-50 mt-2">2 hours ago</div>
                  </div>
                </div>
              </li>

              <li className="p-4 bg-gray-900 rounded-md">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-md bg-gradient-to-tr from-green-600 to-teal-500 flex items-center justify-center text-xs font-semibold">NEWS</div>
                  <div className="flex-1">
                    <div className="font-medium">Drake Announces World Tour</div>
                    <div className="text-sm opacity-60 mt-1">The rap icon is set to perform in Nairobi next month.</div>
                    <div className="text-xs opacity-50 mt-2">5 hours ago</div>
                  </div>
                </div>
              </li>

              <li className="p-4 bg-gray-900 rounded-md">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-md bg-gradient-to-tr from-red-600 to-pink-500 flex items-center justify-center text-xs font-semibold">NEWS</div>
                  <div className="flex-1">
                    <div className="font-medium">Rihanna's Anti Album Turns 10</div>
                    <div className="text-sm opacity-60 mt-1">Celebrating a decade of iconic tracks.</div>
                    <div className="text-xs opacity-50 mt-2">1 day ago</div>
                  </div>
                </div>
              </li>

              <li className="p-4 bg-gray-900 rounded-md">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-md bg-gradient-to-tr from-indigo-600 to-blue-500 flex items-center justify-center text-xs font-semibold">NEWS</div>
                  <div className="flex-1">
                    <div className="font-medium">Chris Brown Collaborates with Local Artists</div>
                    <div className="text-sm opacity-60 mt-1">New tracks featuring Kenyan talent.</div>
                    <div className="text-xs opacity-50 mt-2">2 days ago</div>
                  </div>
                </div>
              </li>

              <li className="p-4 bg-gray-900 rounded-md">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-md bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-xs font-semibold">NEWS</div>
                  <div className="flex-1">
                    <div className="font-medium">SZA Wins Grammy for SOS</div>
                    <div className="text-sm opacity-60 mt-1">Another award for the hit album.</div>
                    <div className="text-xs opacity-50 mt-2">3 days ago</div>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Featured Story</h2>
            <div className="w-full h-44 rounded-lg overflow-hidden mb-4 bg-gray-700 flex flex-col items-center justify-center">
              <div className="text-xl font-semibold">Ayra Starr's Rise</div>
              <div className="text-sm opacity-60 mt-1">Ayra Starr's Rise</div>
              <div className="mt-4 text-sm opacity-70 text-center">Read the full article on her journey to stardom.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default News;
