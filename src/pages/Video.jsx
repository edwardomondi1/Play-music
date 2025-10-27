import { useState } from 'react';
import db from '../../db.json';

const { videos } = db;

function Video() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  const currentVideo = videos[currentVideoIndex];

  const playSpecificVideo = (index) => {
    setCurrentVideoIndex(index);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-4xl font-bold mb-8 text-center">Video Player</h1>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <video
            key={currentVideoIndex}
            controls
            className="w-full rounded-lg"
            src={currentVideo.src}
          >
            Your browser does not support the video tag.
          </video>
          <h2 className="text-2xl mt-4">{currentVideo.title}</h2>
        </div>
        <div>
          <h3 className="text-xl mb-4">Video List</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {videos.map((video, index) => (
              <div
                key={video.id}
                className={`p-4 cursor-pointer rounded-lg border ${index === currentVideoIndex ? 'border-blue-500 bg-gray-800' : 'border-gray-700 hover:bg-gray-800'}`}
                onClick={() => playSpecificVideo(index)}
              >
                <h4 className="font-semibold">{video.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Video;
