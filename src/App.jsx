import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Video from './pages/Video';
import Download from './pages/Download';
import Live from './pages/Live';
import News from './pages/News';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900">
        <nav className="bg-gray-800 p-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <h1 className="text-white text-2xl font-bold">Play Music</h1>
            <ul className="flex space-x-6">
              <li><Link to="/" className="text-white hover:text-gray-300">Home</Link></li>
              <li><Link to="/video" className="text-white hover:text-gray-300">Video</Link></li>
              <li><Link to="/download" className="text-white hover:text-gray-300">Download</Link></li>
              <li><Link to="/live" className="text-white hover:text-gray-300">Live</Link></li>
              <li><Link to="/news" className="text-white hover:text-gray-300">News</Link></li>
            </ul>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/video" element={<Video />} />
          <Route path="/download" element={<Download />} />
          <Route path="/live" element={<Live />} />
          <Route path="/news" element={<News />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
