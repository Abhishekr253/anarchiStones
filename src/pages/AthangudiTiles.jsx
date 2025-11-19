import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

// Import Athangudi tile images
import At100 from "../assets/athangudi/At100.jpg";
import At101 from "../assets/athangudi/At101.jpg";
import At102 from "../assets/athangudi/At102.jpg";
import At103 from "../assets/athangudi/At103.jpg";
import At104 from "../assets/athangudi/At104.jpg";
import At105 from "../assets/athangudi/At105.jpg";
import At106 from "../assets/athangudi/At106.jpg";
import At107 from "../assets/athangudi/At107.jpg";
import At108 from "../assets/athangudi/At108.jpg";
import At109 from "../assets/athangudi/At109.jpg";

const tiles = [
  {
    image: At100,
    name: "Athangudi Tile AT100",
    description:
      "A classic Athangudi tile featuring intricate floral motifs that bring timeless elegance to floors and walls.",
  },
  {
    image: At101,
    name: "Athangudi Tile AT101",
    description:
      "Traditional hand-pressed tile with rich heritage hues, adding warmth to living and dining spaces.",
  },
  {
    image: At102,
    name: "Athangudi Tile AT102",
    description:
      "Vibrant geometric design crafted to create symmetry and visual rhythm in classic interiors.",
  },
  {
    image: At103,
    name: "Athangudi Tile AT103",
    description:
      "Bold floral patterns reflecting Chettinad artistry, perfect for hallways and courtyards.",
  },
  {
    image: At104,
    name: "Athangudi Tile AT104",
    description:
      "Elegant square motifs with balanced contrast — ideal for heritage homes and boutique spaces.",
  },
  {
    image: At105,
    name: "Athangudi Tile AT105",
    description:
      "Handcrafted tile in deep earthy tones, adding rustic charm and authenticity to interiors.",
  },
  {
    image: At106,
    name: "Athangudi Tile AT106",
    description:
      "Artisanal craftsmanship blending bold design with smooth glossy finish for refined interiors.",
  },
  {
    image: At107,
    name: "Athangudi Tile AT107",
    description:
      "Delicate floral geometry crafted with precision, perfect for verandas and decorative flooring.",
  },
  {
    image: At108,
    name: "Athangudi Tile AT108",
    description:
      "Brightly colored handcrafted tile that reflects traditional Tamil heritage with modern versatility.",
  },
  {
    image: At109,
    name: "Athangudi Tile AT109",
    description:
      "Intricately patterned tile offering a balance of color and tradition for luxurious interiors.",
  },
];

function AthangudiTiles() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;

  const handleClick = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="py-16 px-6 md:px-12 bg-emerald-50  relative">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Athangudi Tiles
        </h1>
        <p className="text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed">
          Experience the charm of handmade craftsmanship with our{" "}
          <strong>Athangudi Tiles</strong>, known for their vivid colors and
          intricate traditional patterns. Perfect for creating heritage-inspired
          interiors.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {tiles.map((tile, idx) => (
            <TileCard
              key={idx}
              item={tile}
              isTouch={isTouch}
              expanded={expandedIndex === idx}
              hovered={hoveredIndex === idx}
              onClick={() => handleClick(idx)}
              onHover={() => setHoveredIndex(idx)}
              onLeave={() => setHoveredIndex(null)}
            />
          ))}
        </div>

        <div className="absolute bottom-4 left-4">
          <Link
            to="/"
            className="flex items-center gap-1 text-black px-3 py-1.5 rounded-md shadow-md bg-gray-100 hover:bg-gray-900 transition-all text-sm cursor-pointer"
          >
            <ArrowLeft className="w-3 h-3" />
            Back
          </Link>
        </div>
      </div>
    </section>
  );
}

const TileCard = ({ item, isTouch, expanded, hovered, onClick, onHover, onLeave }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="flex flex-col items-center"
  >
    <div
      className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-lg cursor-pointer"
      onClick={onClick}
      onMouseEnter={() => !isTouch && onHover()}
      onMouseLeave={() => !isTouch && onLeave()}
      onTouchStart={() => isTouch && onHover()}
    >
      <img
        src={item.image}
        alt={item.name}
        className={`w-full h-full object-cover transition-transform duration-700 ${
          hovered && "scale-110"
        }`}
      />
      <div
        className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
          hovered || expanded ? "opacity-100" : "opacity-0"
        }`}
      >
        <h3 className="text-white text-xl font-bold tracking-wide text-center px-2 text-[14px]">
          {item.name}
        </h3>
      </div>
    </div>

    <motion.div
      initial={false}
      animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      className="overflow-hidden text-center"
    >
      <p className="mt-3 text-gray-700 font-semibold text-sm md:text-base leading-relaxed px-2 text-left">
        {item.description}
      </p>
    </motion.div>
  </motion.div>
);

export default AthangudiTiles;
