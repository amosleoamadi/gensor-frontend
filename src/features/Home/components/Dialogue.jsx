import dialogueLogo from "../../../assets/dialogue.png";

const DialogueSubscribe = () => {
  return (
    <section className="w-full bg-white py-12 sm:py-16 md:py-24 px-6 md:px-16 lg:px-24 flex items-center justify-center overflow-hidden border-t border-neutral-100">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
        {/* Left Side: Image Container - Centered on mobile, right-aligned on desktop */}
        <div className="md:col-span-5 flex items-center justify-center md:justify-end select-none">
          <div className="w-full max-w-70 sm:max-w-[320px] md:max-w-[90%] aspect-3/1 flex items-center justify-center">
            <img
              src={dialogueLogo}
              alt="Gensler Dialogue Now Logo Layout"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Right Side: Text & Button - Centered text on mobile, left-aligned on desktop */}
        <div className="md:col-span-7 flex flex-col items-center md:items-start space-y-5 max-w-xl mx-auto md:mx-0 text-center md:text-left">
          <p className="text-neutral-900 text-sm sm:text-base md:text-lg font-medium leading-relaxed">
            Want more of Gensler’s design insights? Sign up for our{" "}
            <span className="font-extrabold text-black">dialogue</span> Now
            newsletters to get regular updates sent directly to your inbox.
          </p>

          {/* Button: Full width on mobile, auto width on desktop */}
          <div className="pt-1 w-full md:w-auto">
            <button className="bg-[#E51B24] text-white font-extrabold text-xs tracking-widest px-6 py-3 sm:px-8 sm:py-3.5 hover:bg-[#b81219] transition-colors duration-300 uppercase rounded-sm shadow-md cursor-pointer w-full md:w-auto">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DialogueSubscribe;
