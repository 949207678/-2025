import React, { useRef, useState } from 'react';
import { useStore } from '../store';

export const UIOverlay: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const musicInputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const { addPhotos, clearPhotos, handData, photos } = useStore();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newUrls = Array.from(e.target.files).map((file: any) => URL.createObjectURL(file));
      addPhotos(newUrls);
      e.target.value = '';
    }
  };

  const handleMusicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && audioRef.current) {
      const url = URL.createObjectURL(e.target.files[0]);
      audioRef.current.src = url;
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Cursor style logic for Heart
  const getCursorStyle = () => {
    // Pinching (Grab): Deep red, intense white glow
    if (handData.isPinching) return 'text-red-600 drop-shadow-[0_0_12px_rgba(255,255,255,0.9)] scale-90';
    // Fist (Tree): Standard bright red
    if (handData.isFist) return 'text-red-500 drop-shadow-[0_0_10px_rgba(255,100,100,0.6)]';
    // Open (Explode): Rose pink with gold glow
    if (handData.isOpen) return 'text-rose-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.8)] scale-125';
    // Default / Lost
    return 'text-red-300 opacity-50';
  };

  // Base size for the cursor
  const getCursorSize = () => {
    return 'w-12 h-12';
  };

  return (
    <>
      <audio ref={audioRef} loop />

      {/* Top Center: Title */}
      <div className="fixed top-8 w-full z-10 pointer-events-none flex flex-col items-center justify-center">
        <h1 className="font-british text-4xl sm:text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-200 to-amber-500 drop-shadow-[0_0_25px_rgba(251,191,36,0.6)] tracking-widest opacity-90 text-center px-4">
          Merry Christmas
        </h1>
        <p className="font-british text-amber-200/60 text-xs sm:text-sm tracking-[0.5em] mt-2 uppercase">Golden Dream</p>
      </div>

      {/* Hand Cursor Visualizer - Red Heart */}
      {handData.detected && (
        <div 
          className={`hand-cursor transition-all duration-200 ease-out z-[100] ${getCursorStyle()} ${getCursorSize()}`}
          style={{
            left: `${handData.x * 100}%`,
            top: `${handData.y * 100}%`,
            // transform is handled by CSS class 'hand-cursor' (-50%, -50%) 
          }}
        >
          <svg 
            viewBox="0 0 24 24" 
            fill="currentColor"
            className="w-full h-full filter drop-shadow-sm"
          >
             <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      )}

      {/* Bottom Left: Controls */}
      <div className="fixed bottom-6 left-6 md:bottom-8 md:left-8 z-20 flex flex-col items-start gap-4 pointer-events-auto">
        
        {/* Control Group */}
        <div className="flex flex-col gap-2 md:gap-3 bg-black/20 backdrop-blur-md p-2 md:p-3 rounded-2xl border border-amber-500/20 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          
          {/* Add Photos */}
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="group relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-gradient-to-b from-red-700 to-red-900 rounded-xl text-white shadow-lg hover:scale-105 hover:border-amber-400 border border-transparent transition-all duration-300"
            title="Add Memory"
          >
            <span className="text-lg md:text-xl drop-shadow-md">📷</span>
            {/* Tooltip */}
            <span className="absolute left-12 md:left-14 top-1/2 -translate-y-1/2 bg-black/80 text-amber-100 text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-amber-500/30">
              Add Photos
            </span>
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            multiple
            onChange={handleFileChange} 
          />

          {/* Music Control */}
          <div className="relative group">
            <button 
              onClick={toggleMusic}
              className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-xl border transition-all duration-300 ${isPlaying ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.3)]' : 'bg-gray-900/50 border-white/10 text-white/50 hover:bg-gray-800'}`}
            >
              {isPlaying ? (
                <div className="flex gap-1 h-3 md:h-4 items-end">
                   <div className="w-0.5 md:w-1 bg-amber-300 animate-[bounce_1s_infinite]"></div>
                   <div className="w-0.5 md:w-1 bg-amber-300 animate-[bounce_1.2s_infinite]"></div>
                   <div className="w-0.5 md:w-1 bg-amber-300 animate-[bounce_0.8s_infinite]"></div>
                </div>
              ) : (
                <span className="text-lg md:text-xl">♫</span>
              )}
            </button>
            {/* Hidden upload for music */}
            <button
               onClick={() => musicInputRef.current?.click()}
               className="absolute -top-2 -right-2 w-4 h-4 md:w-5 md:h-5 bg-gray-700 rounded-full flex items-center justify-center text-[8px] text-white border border-gray-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-amber-600"
               title="Change Song"
            >
              ✎
            </button>
          </div>
          <input 
            type="file" 
            ref={musicInputRef} 
            className="hidden" 
            accept="audio/*" 
            onChange={handleMusicChange} 
          />

          {/* Clear Button */}
          {photos.length > 0 && (
            <button 
              onClick={clearPhotos}
              className="w-10 md:w-12 h-6 md:h-8 flex items-center justify-center bg-transparent hover:bg-red-900/30 rounded-lg text-white/40 hover:text-red-400 transition-colors text-[10px] md:text-xs border border-transparent hover:border-red-900/50"
              title="Clear All"
            >
              ✕
            </button>
          )}

        </div>
      </div>
    </>
  );
};