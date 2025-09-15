"use client";
"eslint-disable-next-line react-hooks/exhaustive-deps";

import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

const VideoPlayer = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [showControls, setShowControls] = useState(true);

  // Auto-play on first load
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      if (video.paused) {
        video
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
      setIsMuted(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => setCurrentTime(video.currentTime);

    video.addEventListener("timeupdate", updateTime);
    video.addEventListener("ended", () => setIsPlaying(false));

    return () => {
      video.removeEventListener("timeupdate", updateTime);
      video.removeEventListener("ended", () => setIsPlaying(false));
    };
  }, []);

  // Hide controls after 3 seconds of inactivity
  useEffect(() => {
    const timer = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [showControls, isPlaying]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div
      className="relative w-full h-full group rounded-lg overflow-hidden bg-black cursor-pointer"
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => !isPlaying && setShowControls(false)}
      onClick={togglePlay}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover pointer-events-none"
        muted={isMuted}
      >
        <source src="/righthero.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div
        className={`absolute inset-0 transition-opacity duration-300 ${
          !isPlaying ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-2 sm:top-4 left-2 sm:left-4 text-white px-2 py-1 text-xs sm:text-sm font-semibold rounded">
          OPEN SOURCE MODEL
        </div>

        <div className="absolute bottom-4 sm:bottom-8 left-2 sm:left-4 text-white max-w-[85%]">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">
            FLUX.1 Krea
          </h1>
          <p className="text-xs sm:text-sm md:text-base opacity-90 leading-tight">
            We are making the weight to our FLUX.1 Krea model open source.
            Download and run our model weights, read the technical report or
            generate with it in Krea Image.
          </p>
        </div>
      </div>

      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent transition-opacity duration-300 ${
          showControls && isPlaying ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 pointer-events-none ${
            !isPlaying ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="w-16 h-16 rounded-full bg-background/20 backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all duration-200">
            <Play className="h-8 w-8 text-white ml-1" />
          </div>
        </div>

        <div
          className={`absolute bottom-0 left-0 right-0 p-4 transition-opacity duration-300 ${
            isPlaying ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Control Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-white hover:bg-white/20"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
              >
                <Pause className="h-4 w-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-white hover:bg-white/20"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMute();
                }}
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </Button>
            </div>

            <div className="text-white text-sm">{formatTime(currentTime)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
