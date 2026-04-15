'use client';

import { useState, useRef, useEffect } from 'react';

// ==========================================
// MUSIC PLAYER COMPONENT
// Cozy music player for gallery page
// ==========================================

interface MusicPlayerProps {
  // Replace music file URL here
  audioSrc?: string;
  // Replace album image here
  albumImage?: string;
  // Replace song name here
  songTitle?: string;
  // Replace artist name here
  artistName?: string;
}

export default function MusicPlayer({
  audioSrc = '', // Replace with your music file URL
  albumImage,
  songTitle = 'Our Song', // Replace song name here
  artistName = 'For You', // Replace artist name here
}: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [duration, setDuration] = useState('0:00');
  const audioRef = useRef<HTMLAudioElement>(null);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
        setCurrentTime(formatTime(audio.currentTime));
      }
    };

    const handleLoadedMetadata = () => {
      setDuration(formatTime(audio.duration));
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newProgress = (clickX / rect.width) * 100;
    audio.currentTime = (newProgress / 100) * audio.duration;
  };

  return (
    <div className="music-player">
      {/* Replace music file here */}
      <audio ref={audioRef} src={audioSrc} />
      
      {/* Replace album image here */}
      <div className="album-cover">
        {albumImage ? (
          <img src={albumImage} alt="Album cover" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '15px' }} />
        ) : (
          <span>🎵</span>
        )}
      </div>
      
      <div className="player-info">
        {/* Replace song title here */}
        <div className="song-title">{songTitle}</div>
        {/* Replace artist name here */}
        <div className="artist-name">{artistName}</div>
        
        <div className="player-controls">
          <button className="play-button" onClick={togglePlay}>
            {isPlaying ? '⏸' : '▶'}
          </button>
          
          <div className="progress-container">
            <div className="progress-bar" onClick={handleProgressClick}>
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="time-display">
              <span>{currentTime}</span>
              <span>{duration}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
