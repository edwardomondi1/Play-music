import MusicPlayer from '../components/MusicPlayer';

function Home() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-8">Play Music</h1>
        <MusicPlayer />
      </div>
    </div>
  );
}

export default Home;
