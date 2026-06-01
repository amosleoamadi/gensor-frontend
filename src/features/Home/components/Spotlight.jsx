import { useRef } from "react";
import vid from "../../../assets/vid2.mp4";

const Spotlight = () => {
  const containerRef = useRef(null);

  const topics = [
    "Will AI Make the Workplace More Human?",
    "Belonging Is the New Currency",
    "Neurodiversity in the Workplace",
    "What Workers Want Most",
  ];

  return (
    /* The main wrapper sits relative with enough scroll space height */
    <section
      ref={containerRef}
      className="relative w-full h-[200vh] bg-neutral-900"
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden z-0 select-none pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center"
        >
          <source src={vid} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* White fading background mask to fit the image layout profile matches */}
        <div className="absolute inset-0 bg-linear-to-b from-white via-white/60 to-black/30" />
      </div>

      <div className="absolute inset-x-0 top-0 z-10 w-full flex flex-col justify-between px-6 md:px-16 lg:px-24 py-12 md:py-16 min-h-screen pointer-events-none">
        {/* Top Label Segment */}
        <div className="w-full pointer-events-auto">
          <span className="text-black text-xs sm:text-sm font-black uppercase tracking-widest block">
            SPOTLIGHT
          </span>
        </div>

        {/* Core Content Middle Frame Layout Section */}
        <div className="w-full flex flex-col items-start space-y-6 max-w-5xl mt-auto mb-10 pointer-events-auto">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-normal text-neutral-900 tracking-tight leading-[1.15]">
            How AI is Making the Workplace More Human, Not Less
          </h2>
          <p className="text-neutral-800 text-sm sm:text-base md:text-lg font-medium max-w-3xl leading-relaxed opacity-90">
            As artificial intelligence expands the possibilities of what we
            create, the future of work will increasingly depend on spaces that
            amplify human potential.
          </p>
        </div>

        {/* Bottom Grid Overlay Links Row */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-black/10 pointer-events-auto">
          {topics.map((topic, index) => (
            <div
              key={index}
              className="flex flex-col space-y-2 pl-4 border-l-2 border-black/30 hover:border-red-600 transition-colors duration-300 group cursor-pointer"
            >
              <p className="text-neutral-900 text-xs sm:text-sm font-bold leading-snug group-hover:text-red-600 transition-colors duration-200">
                {topic}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="h-screen w-full pointer-events-none" />
    </section>
  );
};

export default Spotlight;
