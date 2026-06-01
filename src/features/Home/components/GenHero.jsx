import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import vid from "../../../assets/vid.mp4";
import vid2 from "../../../assets/vid2.mp4";
import vid3 from "../../../assets/vid3.mp4";
import vid4 from "../../../assets/vid4.mp4";

const GenHero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const videoRefs = useRef([]);

  const slides = [
    {
      title: "When Downtowns Thrive, Cities Thrive",
      description:
        "Explore Gensler's Latest Research on What Draws People to Their Downtowns — and Keeps Them There",
      mediaUrl: vid,
      buttonText: "Learn More",
    },
    {
      title: "Designing Resilient Urban Spaces",
      description:
        "Discover how Gensler integrates sustainability and community into modern architecture.",
      mediaUrl: vid2,
      buttonText: "Discover Sustainability",
    },
    {
      title: "The Future of Mixed-Use Environments",
      description:
        "Insights into creating vibrant, 24/7 destinations that blend living, work, and play.",
      mediaUrl: vid3,
      buttonText: "Discover Mixed-Use Trends",
    },
    {
      title: "Innovation Districts: A New Economic Engine",
      description:
        "Case studies from leading global cities redefining urban growth through innovation hubs.",
      mediaUrl: vid4,
      buttonText: "Explore Innovation Districts",
    },
  ];

  const trendingTopics = [
    "Workplace Trends for 2026",
    "Gensler Product Sustainability Standards™",
    "Conversions+™ by Gensler",
  ];

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowLeft") goToPrevSlide();
      else if (event.key === "ArrowRight") goToNextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((video) => {
      if (video) video.pause();
    });
    const currentVideo = videoRefs.current[currentSlide];
    if (currentVideo) {
      currentVideo
        .play()
        .catch((err) => console.warn("Video play failed:", err));
    }
  }, [currentSlide]);

  return (
    <section className="relative w-full h-[80vh] sm:h-[90vh] md:h-[calc(102vh-73px)] bg-black/50 overflow-hidden flex flex-col justify-between">
      {/* Background Video Layer */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          ref={(el) => (videoRefs.current[currentSlide] = el)}
          src={slides[currentSlide].mediaUrl}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
      </div>

      {/* Hero Content - Layout structure preserved; copy/button hidden via responsive utility on mobile */}
      <div className="relative w-full max-w-[88%] mx-auto z-10 flex flex-col items-start space-y-4 sm:space-y-6 text-white pt-16 sm:pt-20 md:pt-30 pl-4 sm:pl-6 md:pl-10">
        <h1 className="hidden md:block text-xl sm:text-3xl md:text-5xl font-black tracking-tight max-w-4xl leading-tight md:leading-[1.12] animate-in fade-in duration-500">
          {slides[currentSlide].title}
        </h1>
        <div className="hidden md:block w-12 h-1.5 bg-[#FFD301] rounded-full" />
        <p className="hidden md:block text-neutral-200 text-xs sm:text-base md:text-lg font-medium max-w-3xl leading-relaxed animate-in fade-in duration-500">
          {slides[currentSlide].description}
        </p>
        <div className="hidden md:block pt-2">
          <button className="group flex items-center justify-center gap-2 border-2 border-white text-white bg-transparent font-bold px-5 sm:px-7 py-2 sm:py-3 hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-wider text-xs sm:text-sm cursor-pointer">
            {slides[currentSlide].buttonText}
          </button>
        </div>
      </div>

      {/* Navigation Arrows - Left as they were originally across all screen views */}
      <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 z-20 flex justify-between pointer-events-none">
        <button
          onClick={goToPrevSlide}
          className="p-2 text-white/60 hover:text-white transition-colors pointer-events-auto cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft size={44} className="stroke-[1.5]" />
        </button>
        <button
          onClick={goToNextSlide}
          className="p-2 text-white/60 hover:text-white transition-colors pointer-events-auto cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight size={44} className="stroke-[1.5]" />
        </button>
      </div>

      {/* Carousel Dots */}
      <div className="absolute bottom-20 md:bottom-24 left-1/2 -translate-x-1/2 z-40 flex items-center space-x-2">
        {slides.map((_, dotIndex) => (
          <button
            key={dotIndex}
            onClick={() => goToSlide(dotIndex)}
            className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              dotIndex === currentSlide
                ? "bg-red-600 scale-110"
                : "bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${dotIndex + 1}`}
          />
        ))}
      </div>

      {/* Footer Trending Bar */}
      <div className="relative w-full bg-black/90 backdrop-blur-md border-t border-neutral-800 z-30 px-4 sm:px-6 py-4 sm:py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 md:gap-6">
        <div className="shrink-0">
          <span className="text-white/60 uppercase tracking-widest text-xs font-black">
            Trending Topics
          </span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center flex-1 gap-2 sm:gap-3 md:gap-6 md:justify-center w-full md:pr-24">
          {trendingTopics.map((topic, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 sm:gap-3 group cursor-pointer text-left"
            >
              <span className="text-white/30 text-xs font-bold font-mono">
                |
              </span>
              <p className="text-white text-xs sm:text-sm font-semibold group-hover:text-[#FFD301] transition-colors duration-200 truncate">
                {topic}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GenHero;
