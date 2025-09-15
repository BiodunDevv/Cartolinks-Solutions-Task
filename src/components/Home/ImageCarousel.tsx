"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ImageCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const images = Array(9).fill("/lefthero.webp");

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, images.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  return (
    <div className="relative w-full h-full group">
      {/* Image Container */}
      <div className="relative w-full h-full overflow-hidden rounded-lg bg-muted">
        <div
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((image, index) => (
            <div key={index} className="w-full h-full flex-shrink-0 relative">
              <img
                src={image}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover"
              />
              
              <div className="absolute top-2 sm:top-4 left-2 sm:left-4 text-white px-2 py-1 text-xs sm:text-sm font-semibold rounded">
                NEW IMAGE MODEL
              </div>
              
              <div className="absolute bottom-4 sm:bottom-8 left-2 sm:left-4 text-white max-w-[60%] sm:max-w-[50%]">
                <h1 className="text-lg sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">
                  WAN 2.2 Image Generation
                </h1>
                <p className="text-xs sm:text-sm md:text-base opacity-90 leading-tight">
                  Generate complex images with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra realistic textures
                </p>
              </div>
              
              <div className="absolute bottom-4 sm:bottom-8 right-2 sm:right-4">
                <Button className="text-xs sm:text-sm px-3 py-2 sm:px-4 sm:py-2 rounded-full" variant="secondary">
                  Try WAN 2.2
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="outline"
        size="icon"
        className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-background/80 backdrop-blur-sm hover:bg-background/90 z-10"
        onClick={goToPrevious}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      <Button
        variant="outline"
        size="icon"
        className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-background/80 backdrop-blur-sm hover:bg-background/90 z-10"
        onClick={goToNext}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute top-3 sm:top-auto sm:-bottom-6 right-2 flex space-x-1 sm:space-x-2">
        {images.map((_, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            className={`w-2 h-2 rounded-full p-0 transition-all duration-200 border-0 ${
              index === currentIndex
                ? "bg-primary dark:bg-primary/30"
                : "bg-muted-foreground/40 dark:bg-white"
            }`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;
