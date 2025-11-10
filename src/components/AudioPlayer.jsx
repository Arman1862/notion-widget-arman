// src/components/AudioPlayer.jsx
import React, { useRef, useState } from "react";
import { Play, Pause, RefreshCw, Volume2 } from "lucide-react"; // Pakai library icon seperti lucide-react

const AudioPlayer = ({ src }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlayPause = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((e) => console.error("Play error:", e));
    }
    setIsPlaying(!isPlaying);
  };

  // Handler untuk slider waktu (progress bar)
  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };
  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };
  const handleSeek = (e) => {
    audioRef.current.currentTime = e.target.value;
    setCurrentTime(e.target.value);
  };

  // ... (Tambahkan tombol lain seperti Mute/Volume jika perlu)

  return (
    <div className="audio-controls">
      {/* Elemen audio yang disembunyikan */}
      <audio
        ref={audioRef}
        src={src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
        loop // Biasanya lofi stream dibuat loop
        style={{ display: "none" }}
      />

      {/* Kontrol di bawah, mirip gambarmu */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <button
          onClick={togglePlayPause}
          style={{
            background: "none",
            border: "none",
            color: "white",
            cursor: "pointer",
          }}
        >
          {isPlaying ? <Pause /> : <Play />}
        </button>
        {/* Tambahkan tombol lain (Repeat, Volume, dll) di sini */}
        <RefreshCw size={20} style={{ margin: "0 10px" }} />
        <Volume2 size={20} />
      </div>

      {/* Slider Waktu (Progress Bar) */}
      <input
        type="range"
        min="0"
        max={duration || 100}
        value={currentTime}
        onChange={handleSeek}
        style={{ width: "100%", accentColor: "white" }}
      />
    </div>
  );
};

export default AudioPlayer;
