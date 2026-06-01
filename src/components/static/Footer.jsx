import { ArrowUp } from "lucide-react";
import careersImage from "../../assets/PaliHigh.png"; // Replace with your actual local path to match image_7b719c.jpg
import { FaFacebook } from "react-icons/fa";
import { LiaLinkedin } from "react-icons/lia";
import { BsInstagram, BsYoutube } from "react-icons/bs";

const CareersAndFooter = () => {
  const footerLinks = [
    "CONTACT",
    "GENSLER FACT SHEET",
    "GUIDING PRINCIPLES",
    "NEWSLETTER",
    "INCLUSION",
    "ETHICS",
    "RESILIENCE",
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="w-full min-h-[115vh] bg-black text-white flex flex-col justify-between overflow-hidden">
      {/* TOP SECTION: Split Careers Grid Banner */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 items-stretch">
        {/* Left Side: Split Hero Image Window */}
        <div className="w-full aspect-4/3 md:aspect-auto min-h-100 md:min-h-137.5 overflow-hidden bg-neutral-900 select-none">
          <img
            src={careersImage}
            alt="Gensler active office design culture environment"
            className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
          />
        </div>

        {/* Right Side: Copywriting block & CTA Trigger Button */}
        <div className="flex flex-col justify-center items-start px-8 sm:px-12 md:px-16 lg:px-24 py-16 md:py-0 bg-black text-left">
          <div className="max-w-xl flex flex-col space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Design Your Career With Us
            </h2>
            <p className="text-neutral-300 text-sm sm:text-base font-normal leading-relaxed opacity-95">
              We grow our firm by growing our people — if you are a recent
              graduate or a seasoned designer who believes in the power of
              design, we invite you to search for opportunities and explore how
              you can reimagine the future with us.
            </p>
            <div className="pt-2">
              <button className="border-2 border-white text-white bg-transparent font-bold text-xs px-7 py-3 hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-wider cursor-pointer">
                Join Our Team
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: Global Corporate Footer */}
      <footer className="w-full bg-black border-t border-neutral-900 px-6 md:px-12 lg:px-16 pt-16 pb-12 mt-auto flex flex-col space-y-10">
        {/* Top Level Row: Text Links and Scroll Back To Top Button Anchor */}
        <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-neutral-900">
          {/* Menu Anchors */}
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {footerLinks.map((link, idx) => (
              <a
                key={idx}
                href={`#${link.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                className="text-xs font-bold tracking-wider text-neutral-400 hover:text-white transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Top of Page Backtrack Controller */}
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-xs font-bold tracking-widest text-neutral-400 hover:text-white transition-colors duration-200 uppercase whitespace-nowrap cursor-pointer group"
          >
            <span>Top of Page</span>
            <div className="p-1 border border-neutral-500 rounded-full group-hover:border-white transition-colors duration-200">
              <ArrowUp size={14} className="stroke-[2.5]" />
            </div>
          </button>
        </div>

        {/* Bottom Level Row: Social Matrices & Legal Metadata Terms Grid */}
        <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Social Profiles Grid Hub */}
          <div className="flex items-center space-x-4 text-neutral-400">
            <a
              href="#linkedin"
              className="p-2 border border-neutral-800 rounded-full hover:bg-white hover:text-black hover:border-white transition-all duration-200"
            >
              <LiaLinkedin size={15} className="fill-current stroke-none" />
            </a>
            <a
              href="#youtube"
              className="p-2 border border-neutral-800 rounded-full hover:bg-white hover:text-black hover:border-white transition-all duration-200"
            >
              <BsYoutube size={15} />
            </a>
            <a
              href="#instagram"
              className="p-2 border border-neutral-800 rounded-full hover:bg-white hover:text-black hover:border-white transition-all duration-200"
            >
              <BsInstagram size={15} />
            </a>
            <a
              href="#facebook"
              className="p-2 border border-neutral-800 rounded-full hover:bg-white hover:text-black hover:border-white transition-all duration-200"
            >
              <FaFacebook size={15} className="fill-current stroke-none" />
            </a>
          </div>

          {/* Copyright String Frame & Subtext Terms Links */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-neutral-500 font-medium">
            <span>© 2026 Gensler, All Rights Reserved</span>
            <span className="hidden sm:inline text-neutral-800">|</span>
            <a
              href="#privacy"
              className="hover:text-neutral-300 transition-colors"
            >
              Privacy Statement
            </a>
            <span className="hidden sm:inline text-neutral-800">|</span>
            <a
              href="#cookies"
              className="hover:text-neutral-300 transition-colors"
            >
              Cookie Preferences
            </a>
            <span className="hidden sm:inline text-neutral-800">|</span>
            <a
              href="#transparency"
              className="hover:text-neutral-300 transition-colors"
            >
              Transparency Statement
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default CareersAndFooter;
