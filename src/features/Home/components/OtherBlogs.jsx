/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import first from "../../../assets/northside.png";
import second from "../../../assets/project.png";
import third from "../../../assets/metro.png";
import fourth from "../../../assets/meta.png";
import fifth from "../../../assets/gps.png";
import six from "../../../assets/Manhattan.png";
import seven from "../../../assets/citypulse.png";
import eight from "../../../assets/post.png";
import nine from "../../../assets/gensler.png";
import ten from "../../../assets/GenZ.png";
import eleven from "../../../assets/PaliHigh.png";
import twelve from "../../../assets/neuroinclusive.png";

const OtherBlogs = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showButtons, setShowButtons] = useState(false);
  const [visibleSlides, setVisibleSlides] = useState(3);
  const sectionRef = useRef(null);

  const blogs = [
    {
      image: first,
      title: "Northside: A New Urban Hub in Chicago",
      description:
        "Explore the vibrant new urban hub that's taking shape in Chicago's Northside.",
      link: "#",
    },
    {
      image: second,
      title: "Project Spotlight: The Future of Urban Living",
      description:
        "Discover the innovative approaches shaping the future of urban living.",
      link: "#",
    },
    {
      image: third,
      title: "Metro Mobility: Transforming Public Transportation",
      description:
        "Learn about the latest advancements in metro mobility and their impact on city life.",
      link: "#",
    },
    {
      image: fourth,
      title: "Meta-Cities: The Next Frontier in Urban Development",
      description:
        "Explore the concept of meta-cities and their potential to revolutionize urban planning.",
      link: "#",
    },
    {
      image: fifth,
      title: "GPS Revolution: How Location Technology is Reshaping Cities",
      description:
        "Understand the transformative power of GPS technology in modern urban environments.",
      link: "#",
    },
    {
      image: six,
      title: "Manhattan Reimagined: A Vision for the Future",
      description:
        "See how Manhattan is evolving with new architectural and technological innovations.",
      link: "#",
    },
    {
      image: seven,
      title: "CityPulse: Real-Time Insights into Urban Dynamics",
      description:
        "Experience the power of real-time data in understanding city life.",
      link: "#",
    },
    {
      image: eight,
      title: "The Post-Industrial City: Adapting to a New Era",
      description:
        "Examine how cities are transforming beyond traditional industrial models.",
      link: "#",
    },
    {
      image: nine,
      title: "Gensler's Global Impact: Shaping Cities Worldwide",
      description:
        "Discover how Gensler's innovative design approach is influencing urban development globally.",
      link: "#",
    },
    {
      image: ten,
      title: "GenZ: The Next Generation of Urban Innovators",
      description:
        "Explore the unique perspectives and contributions of GenZ to urban planning and development.",
      link: "#",
    },
    {
      image: eleven,
      title: "Pali High: A Model for Educational Innovation in Urban Settings",
      description:
        "Learn about the cutting-edge educational initiatives at Pali High and their impact on urban communities.",
      link: "#",
    },
    {
      image: twelve,
      title: "Neuroinclusive Cities: Designing for Diverse Cognitive Needs",
      description:
        "Understand the principles of neuroinclusive design and how they're being applied in modern cities.",
      link: "#",
    },
  ];

  // Detect visible slides based on screen width
  useEffect(() => {
    const updateVisibleSlides = () => {
      const width = window.innerWidth;
      if (width < 640) setVisibleSlides(1);
      else if (width < 1024) setVisibleSlides(2);
      else setVisibleSlides(3);
    };
    updateVisibleSlides();
    window.addEventListener("resize", updateVisibleSlides);
    return () => window.removeEventListener("resize", updateVisibleSlides);
  }, []);

  // Reset index when visibleSlides changes to avoid out-of-bounds
  useEffect(() => {
    const maxIndex = Math.max(0, blogs.length - visibleSlides);
    if (currentIndex > maxIndex) setCurrentIndex(maxIndex);
  }, [visibleSlides, currentIndex, blogs.length]);

  // Scroll detection for bottom buttons
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const hasScrolledToLimit = rect.top <= window.innerHeight * 0.45;
      setShowButtons(hasScrolledToLimit);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const maxIndex = Math.max(0, blogs.length - visibleSlides);
  const slideWidthPercent = 100 / visibleSlides;
  const gap = 24; // 1.5rem = 24px

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-12 sm:py-16 md:py-20 overflow-hidden select-none"
    >
      <div className="w-full max-w-[94%] mx-auto">
        {/* Carousel Container */}
        <div className="relative w-full overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * slideWidthPercent}%)`,
              gap: `${gap}px`,
            }}
          >
            {blogs.map((blog, idx) => (
              <div
                key={idx}
                className="shrink-0 flex flex-col space-y-3 sm:space-y-4 text-left"
                style={{
                  width: `calc(${slideWidthPercent}% - ${(gap * (visibleSlides - 1)) / visibleSlides}px)`,
                }}
              >
                {/* Image */}
                <div className="w-full aspect-16/10 bg-neutral-100 overflow-hidden rounded-sm">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* Category */}
                <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-extrabold">
                  IN THE MEDIA
                </span>

                {/* Title */}
                <a
                  href={blog.link}
                  className="text-base sm:text-lg md:text-xl font-extrabold text-[#080808] hover:text-red-600 hover:underline tracking-tight leading-snug line-clamp-2 transition-colors duration-200"
                >
                  {blog.title}
                </a>

                {/* Description */}
                <p className="text-neutral-600 text-xs sm:text-sm font-medium leading-relaxed line-clamp-3">
                  {blog.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex flex-col items-center justify-center mt-10 sm:mt-12 space-y-2">
          <div className="flex items-center space-x-6 text-black">
            <button
              onClick={prevSlide}
              className="p-2 hover:text-red-600 transition-colors duration-200 cursor-pointer"
              aria-label="Previous slides"
            >
              <ArrowLeft size={26} className="stroke-[2.5]" />
            </button>
            <button
              onClick={nextSlide}
              className="p-2 hover:text-red-600 transition-colors duration-200 cursor-pointer"
              aria-label="Next slides"
            >
              <ArrowRight size={26} className="stroke-[2.5]" />
            </button>
          </div>
          <span className="text-neutral-900 font-bold tracking-widest text-xs">
            {currentIndex + 1} / {blogs.length}
          </span>
        </div>

        {/* Bottom Action Buttons (appear on scroll) */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 sm:mt-16 transition-all duration-700 ease-in-out transform ${
            showButtons
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-8 pointer-events-none"
          }`}
        >
          <button className="border-2 border-neutral-900 text-neutral-900 bg-transparent font-black text-xs px-6 py-3.5 hover:bg-neutral-900 hover:text-white transition-all duration-300 uppercase tracking-wider cursor-pointer w-full sm:w-auto">
            View Latest Research
          </button>
          <button className="border-2 border-neutral-900 text-neutral-900 bg-transparent font-black text-xs px-6 py-3.5 hover:bg-neutral-900 hover:text-white transition-all duration-300 uppercase tracking-wider cursor-pointer w-full sm:w-auto">
            View Dialogue Blog
          </button>
        </div>
      </div>
    </section>
  );
};

export default OtherBlogs;
