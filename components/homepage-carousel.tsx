"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  title: string;
  image: string;
  isCenteredText?: boolean;
}

export default function HomepageCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const slides: Slide[] = [
    {
      title: "Skill Assessment",
      image: "/images/homepage/Carousel/Drivers License.jpg",
      isCenteredText: false,
    },
    {
      title: "Quiz Excellence",
      image: "/images/homepage/Carousel/Pick - Laptop.jpg",
      isCenteredText: false,
    },
    {
      title: "Learning Journey",
      image: "/images/homepage/Carousel/Secure Center.jpg",
      isCenteredText: false,
    },
    {
      title: "Hiring Simplified",
      image: "/images/homepage/Carousel/Skill Library.jpg",
      isCenteredText: true,
    },
  ];

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentSlide, isAnimating]);

  return (
    <div className="relative w-full h-screen bg-white overflow-hidden">
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-all duration-500 ease-in-out ${
              index === currentSlide
                ? "opacity-100 translate-x-0"
                : "opacity-0 pointer-events-none"
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                className="object-cover"
              />
            </div>

            {/* Text Overlay */}
            <div className="relative h-full w-full z-10 max-w-7xl mx-auto px-6 md:px-12">
              <h3
                className={`absolute top-40 text-3xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-blue-600 to-yellow-400 bg-clip-text text-transparent max-w-3xl leading-tight select-none ${
                  slide.isCenteredText
                    ? "left-1/2 -translate-x-1/2 text-center w-full px-4"
                    : "left-6 md:left-12 text-left"
                }`}
              >
                {slide.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-md z-20 transition-all hover:scale-105"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6 text-[#00418d]" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow-md z-20 transition-all hover:scale-105"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6 text-[#00418d]" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-[#f73e5d] w-8" : "bg-gray-300 hover:bg-gray-400 w-2.5"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
