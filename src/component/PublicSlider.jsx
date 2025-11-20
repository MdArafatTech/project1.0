import React, { useState } from "react";
import { Link } from "react-router-dom";

// Images
import pb3 from "../assets/pb3.webp";
import pb4 from "../assets/pb4.webp";
import pb5 from "../assets/pb5.png";
import pb6 from "../assets/pb6.webp";

const timelineData = [
  { title: "Dec 2024: IKSEA Conference", location: "Cambridge, UK", media: pb3 },
  { title: "Sep 2024: Silicon Valley Cybersecurity Institute", location: "San Jose, USA", media: pb4 },
  { title: "May 2024: DeveloperWeek Management", location: "San Francisco, USA", media: pb5 },
  { title: "Feb 2024: DeveloperWeek", location: "San Francisco, USA", media: pb6 },
  {
    title: "April 2024: LinuxFest Northwest",
    location: "Blaine, Washington",
    media: "https://www.youtube.com/embed/ZNE-YZysPF0?si=Rrms_FmspRfhQ4JO",
    type: "iframe",
  },
];

const PublicTimelineCarousel = () => {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % timelineData.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + timelineData.length) % timelineData.length);
  };

  return (
    <div className="px-[5%] py-16 bg-black text-white">
      <h1 className="text-3xl lg:text-6xl font-bold text-center uppercase mb-8">
        Timeline
      </h1>

      <div className="relative w-full max-w-4xl mx-auto">

        {/* Carousel Card */}
        <div className="bg-gray-900 rounded-xl shadow-lg overflow-hidden">
          {timelineData[index].type === "iframe" ? (
            <iframe
              className="w-full h-56 md:h-72"
              src={timelineData[index].media}
              title={timelineData[index].title}
              frameBorder="0"
              allowFullScreen
            ></iframe>
          ) : (
            <Link>
              <img
                src={timelineData[index].media}
                alt={timelineData[index].title}
                className="w-full h-56 md:h-72 object-cover"
              />
            </Link>
          )}

          <div className="p-4">
            <h1 className="font-bold text-lg mb-2">{timelineData[index].title}</h1>
            <div className="h-[3px] w-12 bg-red-500 mb-2"></div>
            <p className="text-gray-300 text-sm">{timelineData[index].location}</p>
          </div>
        </div>

        {/* Next / Previous Buttons */}
        <button
          onClick={handlePrev}
          className="absolute top-1/2 left-0 -translate-y-1/2 bg-white/20 px-3 py-1 rounded hover:bg-white/40"
        >
          ‹
        </button>

        <button
          onClick={handleNext}
          className="absolute top-1/2 right-0 -translate-y-1/2 bg-white/20 px-3 py-1 rounded hover:bg-white/40"
        >
          ›
        </button>

      </div>
    </div>
  );
};

export default PublicTimelineCarousel;
