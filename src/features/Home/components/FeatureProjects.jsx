import { useState } from "react";
import { ChevronRight } from "lucide-react";

import image from "../../../assets/los-angeles.png";
import image2 from "../../../assets/escapade.png";
import image3 from "../../../assets/mcdonalds.png";

const FeatureProjects = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const images = [
    {
      image: image,
      title: "Los Angeles International Airport (LAX) Master Plan",
    },
    {
      image: image2,
      title: "Escapade Resort",
    },
    {
      image: image3,
      title: "McDonald's Brand Redesign",
    },
  ];

  const hoverData = [
    {
      title: "Los Angeles International Airport (LAX) Master Plan",
      state: "California, USA",
      description:
        "Gensler's master plan for LAX focuses on enhancing passenger experience, improving operational efficiency, and creating a more sustainable and resilient airport environment.",
    },
    {
      title: "Escapade Resort",
      state: "Miami, USA",
      description:
        "A luxury resort destination offering unparalleled hospitality and stunning coastal views.",
    },
    {
      title: "McDonald's Brand Redesign",
      state: "Global",
      description:
        "A comprehensive rebranding effort to modernize McDonald's image and appeal to a new generation of consumers.",
    },
  ];

  return (
    <section className="w-full bg-gray-100 py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
        {images.map((item, index) => {
          const detail = hoverData[index];
          const isHovered = hoveredIndex === index;

          return (
            <div
              key={index}
              className="relative w-full aspect-4/5 sm:aspect-3/4 md:aspect-16/18 bg-neutral-100 overflow-hidden cursor-pointer group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              // Optional: touch-friendly – on click toggle for mobile
              onClick={() => {
                if (window.innerWidth < 768) {
                  setHoveredIndex(isHovered ? null : index);
                }
              }}
            >
              {/* Core Project Visual Asset */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Default State: Title in Bottom-Left Corner */}
              <div
                className={`absolute bottom-4 left-4 right-8 sm:bottom-6 sm:left-6 text-left z-10 pointer-events-none transition-all duration-300 ${
                  isHovered
                    ? "opacity-0 -translate-y-2"
                    : "opacity-100 translate-y-0"
                }`}
              >
                <h3 className="text-white text-sm sm:text-base md:text-lg font-black tracking-tight leading-snug drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)] line-clamp-2">
                  {item.title}
                </h3>
              </div>

              {/* Hover State Panel */}
              <div
                className={`absolute inset-0 bg-white z-20 p-4 sm:p-6 md:p-8 flex flex-col justify-center items-start text-left transition-all duration-400 ease-out ${
                  isHovered
                    ? "opacity-100 translate-y-0 border border-red-600"
                    : "opacity-0 translate-y-full pointer-events-none"
                }`}
              >
                <span className="text-[10px] font-black uppercase tracking-widest text-red-600 mb-1">
                  {detail?.state}
                </span>
                <h4 className="text-sm sm:text-base md:text-lg font-extrabold text-neutral-900 leading-tight tracking-tight mb-2 pr-4 sm:pr-6">
                  {detail?.title}
                </h4>
                <p className="text-neutral-600 text-xs sm:text-sm font-medium leading-relaxed pr-4 sm:pr-8 line-clamp-4">
                  {detail?.description}
                </p>
                <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 border border-neutral-900 rounded-full flex items-center justify-center text-neutral-900 hover:bg-neutral-900 hover:text-white transition-all duration-200">
                    <ChevronRight size={18} className="stroke-[2.5]" />
                  </div>
                </div>
              </div>

              {/* Gradient Overlay for text readability */}
              <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-90 group-hover:opacity-0 transition-opacity duration-300 pointer-events-none" />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FeatureProjects;
