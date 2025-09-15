import React from "react";
import ImageCarousel from "./ImageCarousel";
import VideoPlayer from "./VideoPlayer";

const HeroTop = () => {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10  py-6">
      <div className="max-w-9xl mx-auto">
        {/* Desktop Layout */}
        <div className="hidden md:flex gap-6 h-[60vh]">
          <div className="w-[60%] h-full">
            <ImageCarousel />
          </div>

          <div className="w-[40%] h-full">
            <VideoPlayer />
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden space-y-6">
          <div className="w-full h-[40vh]">
            <ImageCarousel />
          </div>

          <div className="w-full h-[40vh]">
            <VideoPlayer />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroTop;
