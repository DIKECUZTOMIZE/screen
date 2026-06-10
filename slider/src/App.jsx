import { useState, useEffect } from "react";

export default function App() {
  const [index, setIndex] = useState(0);
  const [transition, setTransition] = useState(true);

  const slides = [
    {
      img: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4",
      title: "Live Shows 🎤",
    },
    {
      img: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2",
      title: "Competitions 🏆",
    },
    {
      img: "https://images.unsplash.com/photo-1515169067868-5387ec356754",
      title: "Movies 🎬",
    },
    {
      img: "https://images.unsplash.com/photo-1515169067868-5387ec356754",
      title: "Movies 🎬",
    },
    {
      img: "https://images.unsplash.com/photo-1515169067868-5387ec356754",
      title: "Movies 🎬",
      name:'sanjit'
    },
  ];

  // 👉 Clone first slide
  const extendedSlides = [...slides, slides[0]];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // 👉 Handle infinite reset
  useEffect(() => {
    if (index === slides.length) {
      setTimeout(() => {
        setTransition(false);
        setIndex(0);
      }, 500);

      setTimeout(() => {
        setTransition(true);
      }, 600);
    }
  }, [index]);

  // 👉 3 dots control
  const dotIndex = index % 3;

  return (
    <div className="py-10 bg-red-400 overflow-hidden">
      <div className="w-full h-80 relative overflow-hidden  ">
        {/* 🔹 Slides */}
        <div
          className={`flex h-full ${transition ? "transition-transform duration-500" : ""} w-[90%] gap-2`}
          style={{
            transform: `translateX(-${index * 100}%)`,
          }}
        >
          {extendedSlides.map((slide, i) => (
            <div key={i} className="min-w-full h-full relative">
              <img
                src={slide.img}
                className="w-full h-full object-cover rounded-2xl"
              />

              <h1 className="absolute bottom-5 left-5 text-white text-xl font-bold">
                {slide.title}
              </h1> 
              <h1 className="absolute bottom-5 top-0 left-0 text-white text-xl font-bold">
                {slide.name}
              </h1>

            
            </div>
          ))}
        </div>

        {/* 🔹 Only 3 Dots */}
        <div className="absolute bottom-3 w-full flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2 w-2 rounded-full cursor-pointer transition-all duration-300 ${
                i === dotIndex ? "bg-white w-4" : "bg-gray-400"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
