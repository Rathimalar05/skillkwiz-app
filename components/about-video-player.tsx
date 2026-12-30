"use client";

import { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  RotateCcw,
} from "lucide-react";

const VIDEO_SRC = "/images/aboutpage/about_video.mp4";
const PREVIEW_TIMESTAMP = 40; // Crisp "SKILL TEST / SKILL REPORT" frame inside about_video.mp4

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function AboutVideoPlayer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasStartedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    setDuration(video.duration || 0);
    video.volume = volume;
    video.muted = isMuted;

    // Seek to a representative real frame inside about_video.mp4 as the thumbnail
    if (!hasStartedRef.current && video.duration > PREVIEW_TIMESTAMP) {
      video.currentTime = PREVIEW_TIMESTAMP;
    }
  };

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.ended) {
      if (!hasStartedRef.current) {
        hasStartedRef.current = true;
        setHasStarted(true);
        video.currentTime = 0;
        setCurrentTime(0);
      } else if (video.ended) {
        video.currentTime = 0;
      }
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        // Fallback: mute if browser blocks autoplay with audio
        video.muted = true;
        setIsMuted(true);
        await video.play().catch(() => {});
        setIsPlaying(!video.paused);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleRestart = async () => {
    const video = videoRef.current;
    if (!video) return;
    hasStartedRef.current = true;
    setHasStarted(true);
    video.currentTime = 0;
    setCurrentTime(0);
    await video.play().catch(() => {});
    setIsPlaying(!video.paused);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !hasStartedRef.current) return;
    setCurrentTime(video.currentTime);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const target = Number(e.target.value);
    hasStartedRef.current = true;
    setHasStarted(true);
    video.currentTime = target;
    setCurrentTime(target);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    const nextVol = Number(e.target.value);
    setVolume(nextVol);
    if (video) {
      video.volume = nextVol;
      if (nextVol === 0) {
        video.muted = true;
        setIsMuted(true);
      } else if (isMuted) {
        video.muted = false;
        setIsMuted(false);
      }
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && volume === 0) {
      setVolume(0.7);
      video.volume = 0.7;
    }
  };

  const toggleFullscreen = async () => {
    const container = containerRef.current;
    if (!container) return;
    try {
      if (!document.fullscreenElement) {
        await container.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // ignore if fullscreen blocked
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-5xl mx-auto rounded-2xl overflow-hidden bg-[#001840] shadow-2xl border border-[#c3dfff]/60"
    >
      <div className="relative aspect-video w-full bg-[#001840]">
        <video
          ref={videoRef}
          className="w-full h-full object-contain cursor-pointer"
          playsInline
          preload="auto"
          poster="/images/aboutpage/about_video.png"
          onLoadedMetadata={handleLoadedMetadata}
          onTimeUpdate={handleTimeUpdate}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onError={() => setHasError(true)}
          onClick={togglePlay}
          aria-label="SkillKwiz overview video"
        >
          <source src={VIDEO_SRC} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Initial Real-Frame Thumbnail Overlay before Play */}
        {!hasStarted && !hasError && (
          <div
            onClick={togglePlay}
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#001840]/20 hover:bg-[#001840]/30 transition-colors cursor-pointer group"
            role="button"
            tabIndex={0}
            aria-label="Play SkillKwiz video"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                togglePlay();
              }
            }}
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#00418d] text-white flex items-center justify-center shadow-2xl ring-4 ring-white/80 transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#f73e5d]">
              <Play className="w-8 h-8 sm:w-9 sm:h-9 ml-1 fill-current" />
            </div>
            <span className="mt-4 px-4 py-1.5 rounded-full bg-[#001840]/80 text-white text-xs sm:text-sm font-medium backdrop-blur-sm">
              Watch How SkillKwiz Works
            </span>
          </div>
        )}

        {/* Error Fallback */}
        {hasError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#001840] text-white p-6 text-center">
            <p className="text-lg font-semibold mb-2">Unable to load video</p>
            <p className="text-sm text-white/75 mb-4">
              Please check your connection or try opening the video directly.
            </p>
            <a
              href={VIDEO_SRC}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full bg-[#f73e5d] text-white text-sm font-medium hover:bg-[#e13250] transition-colors"
            >
              Open Video
            </a>
          </div>
        )}
      </div>

      {/* Custom Accessible Control Bar */}
      <div className="bg-[#002255] text-white px-3 sm:px-5 py-2.5 sm:py-3 flex flex-col gap-2">
        {/* Progress / Seek Slider */}
        <div className="flex items-center gap-3">
          <span className="text-[11px] sm:text-xs font-mono text-white/85 w-9 text-right shrink-0">
            {formatTime(hasStarted ? currentTime : 0)}
          </span>
          <div className="relative flex-1 flex items-center">
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={hasStarted ? currentTime : 0}
              onChange={handleSeek}
              aria-label="Seek video progress"
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-[#f73e5d]"
              style={{
                background: `linear-gradient(to right, #f73e5d 0%, #f73e5d ${progressPct}%, rgba(255,255,255,0.28) ${progressPct}%, rgba(255,255,255,0.28) 100%)`,
              }}
            />
          </div>
          <span className="text-[11px] sm:text-xs font-mono text-white/85 w-9 shrink-0">
            {formatTime(duration)}
          </span>
        </div>

        {/* Buttons Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#f73e5d] hover:bg-[#e13250] text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 ml-0.5 fill-current" />
              )}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart video"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-white/15 text-white/90 hover:text-white transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Volume Controls */}
            <div className="flex items-center gap-2 pl-1">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted || volume === 0 ? "Unmute video" : "Mute video"}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-white/15 text-white/90 hover:text-white transition-colors"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Video volume"
                className="w-20 sm:w-24 h-1.5 rounded-full appearance-none cursor-pointer accent-[#f6c648] bg-white/30"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs text-white/75 font-medium">
              SkillKwiz Overview
            </span>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-white/15 text-white/90 hover:text-white transition-colors"
            >
              {isFullscreen ? (
                <Minimize className="w-4 h-4" />
              ) : (
                <Maximize className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
