import { useState } from "react";
import image1 from "../../../assets/Mart1.png";
import image2 from "../../../assets/TheMart.png";

const Blog = () => {
  // Local state to keep track of which image is currently being hovered
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const posts = [
    {
      image: image1,
      title: "The Mart: A New Icon in Chicago's Skyline",
      description:
        "Discover how The Mart, designed by Gensler, is transforming Chicago's skyline with its innovative design and sustainable features.",
      link: "#",
    },
    {
      image: image2,
      title: "The Mart: A New Icon in Chicago's Skyline",
      description:
        "Discover how The Mart, designed by Gensler, is transforming Chicago's skyline with its innovative design and sustainable features.",
      link: "#",
    },
  ];

  return (
    <section className="w-full bg-white py-16 px-8 md:px-16 lg:px-24 overflow-hidden">
      <div className="max-w-6xl w-full mx-auto flex flex-col space-y-16 md:space-y-24">
        {posts.map((post, index) => {
          const isCurrentHovered = hoveredIndex === index;
          // Determine if the user is hovering over the OTHER image
          const isOtherHovered =
            hoveredIndex !== null && hoveredIndex !== index;

          return (
            <div
              key={index}
              className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center"
            >
              {/* Image Container — Alternating order sequence using md:order utilities */}
              <div
                className={`relative w-full aspect-16/10 rounded-sm overflow-hidden bg-neutral-100 transition-transform duration-700 ease-out z-10 ${
                  index % 2 === 1 ? "md:order-2" : "md:order-1"
                } ${isCurrentHovered ? "scale-95 shadow-md" : ""} ${
                  isOtherHovered ? "scale-105 shadow-2xl" : ""
                }`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover object-center select-none"
                />
              </div>

              <div
                className={`flex flex-col justify-center space-y-3 ${
                  index % 2 === 1 ? "md:order-1" : "md:order-2"
                }`}
              >
                <div className="text-[#080808] font-bold">BLOG</div>
                <a
                  href={post.link}
                  className="inline-block text-2xl sm:text-3xl font-extrabold text-[#080808] hover:text-red-600 hover:underline tracking-tight leading-tight transition-colors duration-200"
                >
                  {post.title}
                </a>

                {/* Subtext Description Paragraph */}
                <p className="text-neutral-600 text-sm sm:text-base max-w-xl font-medium leading-relaxed">
                  {post.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Blog;
