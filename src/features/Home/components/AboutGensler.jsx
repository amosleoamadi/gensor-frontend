const AboutGensler = () => {
  return (
    <section className="w-full bg-[#1c1c1c] py-20 px-6 md:px-16 lg:px-24 flex items-center justify-start text-left overflow-hidden">
      <div className="max-w-4xl w-full flex flex-col space-y-8">
        {/* Main Brand Statement Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight leading-[1.15] max-w-3xl">
          We are creating a better world through the power of design.
        </h2>

        {/* Detailed Descriptive Block Paragraph */}
        <p className="text-neutral-300 text-sm sm:text-base font-normal leading-relaxed max-w-3xl opacity-90">
          Gensler is a global architecture, design, and planning firm with 57
          locations across Asia, Europe, Australia, the Middle East, and the
          Americas. Every day we impact millions of people’s lives with the
          spaces we create, which is why people are at the center of everything
          we do. Designing for the human experience is what allows us to tackle
          the toughest challenges facing cities and shape a more resilient and
          inclusive future for everyone.
        </p>

        {/* Action Button Link */}
        <div className="pt-2">
          <button className="border-2 border-white text-white bg-transparent font-bold text-xs px-6 py-3 hover:bg-white hover:text-[#1c1c1c] transition-all duration-300 uppercase tracking-wider cursor-pointer">
            Learn More About Gensler
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutGensler;
