import { useState, useRef, useEffect } from 'react';
import db from '../../db.json';

const { songs } = db;

function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  const currentSong = songs[currentSongIndex];

  useEffect(() => {
    const audio = audioRef.current;
    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', nextSong);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', nextSong);
    };
  }, [currentSongIndex]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    setCurrentSongIndex((prevIndex) => (prevIndex + 1) % songs.length);
  };

  const prevSong = () => {
    setCurrentSongIndex((prevIndex) => (prevIndex - 1 + songs.length) % songs.length);
  };

  const handleProgressChange = (e) => {
    const audio = audioRef.current;
    const newTime = (e.target.value / 100) * duration;
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (time) => {
    if (isNaN(time)) return '00:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const playSpecificSong = (index) => {
    setCurrentSongIndex(index);
    setIsPlaying(true);
    audioRef.current.play();
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 flex flex-col items-center max-w-md mx-auto">
      <div className="w-full h-44 rounded-lg overflow-hidden mb-4 bg-gray-700 flex flex-col items-center justify-center">
        <div className="text-xl font-semibold text-white">{currentSong.title}</div>
        <div className="text-sm opacity-60 mt-1 text-white">{currentSong.artist}</div>
        <div className="mt-6 w-full px-4">
          <input
            type="range"
            min="0"
            max="100"
            value={duration ? (currentTime / duration) * 100 : 0}
            onChange={handleProgressChange}
            className="w-full"
          />
        </div>
      </div>

      <div className="w-full flex items-center justify-center gap-6 mt-4">
        <button className="p-3 bg-gray-900 rounded-full text-white hover:bg-gray-700" onClick={prevSong}>⏮</button>
        <button className="p-4 bg-white rounded-full text-gray-900 shadow-lg hover:bg-gray-200" onClick={togglePlay}>{isPlaying ? '⏸' : '▶'}</button>
        <button className="p-3 bg-gray-900 rounded-full text-white hover:bg-gray-700" onClick={nextSong}>⏭</button>
      </div>

      <div className="mt-6 w-full text-sm opacity-70 flex items-center justify-between text-white">
        <div>{formatTime(currentTime)}</div>
        <div>{formatTime(duration)}</div>
      </div>

      <div className="mt-6 w-full flex items-center justify-end opacity-60">
        <div className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-white">AP</div>
      </div>

      <audio ref={audioRef} src={currentSong.src} />

      <div className="mt-6 w-full">
        <h3 className="text-white mb-2">Playlist</h3>
        <div className="max-h-40 overflow-y-auto">
          {songs.map((song, index) => (
            <div
              key={song.id}
              className={`p-2 cursor-pointer rounded ${index === currentSongIndex ? 'bg-gray-700' : 'hover:bg-gray-700'} text-white`}
              onClick={() => playSpecificSong(index)}
            >
              {song.title} - {song.artist}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MusicPlayer;
