import React from "react";

function RRCladdingStones() {
  const images = [
    "https://5.imimg.com/data5/SELLER/Default/2024/8/447034167/DB/ZR/TF/3679097/monsoon-black-rr-stone-cladding-500x500.jpg",
    "https://i0.wp.com/picjumbo.com/wp-content/uploads/stone-cladding-wall-free-photo.jpg?w=2210&quality=70",
    "https://tilecrafts.in/images/product/sct-1636209711IMG_20180807_130309.jpg",
    "https://5.imimg.com/data5/SELLER/Default/2021/7/PC/MN/MG/101295177/rr-cladding-random-size.jpg",

  ];

  return (
    <section className="py-16 px-6 md:px-12 bg-gray-400 mt-10">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          RR Cladding Stones
        </h1>

        {/* Subheading */}
        <p className="text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed">
          At <strong>Anarchi Stones</strong>, our RR Cladding Stones embody
          strength, elegance, and natural beauty. Each stone is handpicked to
          bring out unique textures and tones that transform any surface into a
          timeless piece of art. With a focus on quality craftsmanship and
          customer satisfaction, we ensure exceptional results from design to
          delivery.
        </p>

        {/* Masonry-style Image Layout */}
        <div className="columns-1 sm:columns-2 md:columns-2 gap-4 space-y-4">
          {images.map((src, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl shadow-md hover:shadow-xl break-inside-avoid transition"
            >
              <img
                src={src}
                alt={`RR Cladding Stone ${i + 1}`}
                className="w-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RRCladdingStones;
