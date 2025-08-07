"use client";
import Header from "@/app/components/header";
import { useState, useEffect } from "react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=80",
    title: "Find Your Dream Car",
    message: "Browse thousands of new and used cars from trusted sellers.",
  },
  {
    image: "https://images.unsplash.com/photo-1461632830798-3adb3034e4c8?auto=format&fit=crop&w=1200&q=80",
    title: "Sell With Confidence",
    message: "List your car easily and reach genuine buyers quickly.",
  },
  {
    image: "https://images.unsplash.com/photo-1511918984145-48de785d4c4e?auto=format&fit=crop&w=1200&q=80",
    title: "Trusted by Thousands",
    message: "Join our community of happy car owners and sellers.",
  },
];

const achievements = [
  { label: "Cars Sold", value: 12000 },
  { label: "Happy Customers", value: 9500 },
  { label: "Verified Dealers", value: 300 },
  { label: "Years in Business", value: 10 },
];

function useCountUp(target: number, duration = 2500) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const increment = Math.ceil(target / (duration / 16));
    let raf: number;
    function update() {
      start += increment;
      if (start >= target) {
        setCount(target);
      } else {
        setCount(start);
        raf = requestAnimationFrame(update);
      }
    }
    update();
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return count;
}

export default function Home() {
  const [slide, setSlide] = useState(0);

  const nextSlide = () => setSlide((slide + 1) % slides.length);
  const prevSlide = () => setSlide((slide - 1 + slides.length) % slides.length);


  const animatedNumbers = [
    useCountUp(achievements[0].value),
    useCountUp(achievements[1].value),
    useCountUp(achievements[2].value),
    useCountUp(achievements[3].value),
  ];

  return (
    <>
      <Header />
      <main className="flex flex-col items-center min-h-[calc(100vh-64px)] bg-blue-50 py-8">
        <h1 className="text-4xl font-bold text-blue-700 mb-2 text-center">Welcome to Cruise Motors!</h1>
        <p className="mb-8 text-gray-700 text-lg text-center max-w-2xl">
          Your trusted partner for buying and selling cars. Experience a seamless, secure, and enjoyable journey to your next vehicle.
        </p>
        <div className="relative w-[80vw] max-w-4xl aspect-[16/7] rounded-xl overflow-hidden shadow-lg mb-10 bg-white">
          <img
            src={slides[slide].image}
            alt={slides[slide].title}
            className="w-full h-full object-cover transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex flex-col justify-end p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 drop-shadow">{slides[slide].title}</h2>
            <p className="text-lg text-white mb-4 drop-shadow">{slides[slide].message}</p>
          </div>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-blue-700 rounded-full p-2 shadow transition"
            aria-label="Previous"
          >
            &#8592;
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-blue-700 rounded-full p-2 shadow transition"
            aria-label="Next"
          >
            &#8594;
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, idx) => (
              <span
                key={idx}
                className={`block w-3 h-3 rounded-full ${idx === slide ? "bg-blue-600" : "bg-gray-300"}`}
              />
            ))}
          </div>
        </div>
        <section className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          {achievements.map((ach, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg shadow flex flex-col items-center py-6 px-2"
            >
              <span className="text-2xl md:text-3xl font-bold text-blue-700">
                {animatedNumbers[idx].toLocaleString()}+
              </span>
              <span className="text-gray-600 text-sm md:text-base mt-1">{ach.label}</span>
            </div>
          ))}
        </section>
        <div className="bg-blue-600 text-white rounded-lg px-8 py-6 shadow text-center max-w-xl">
          <h3 className="text-xl font-semibold mb-2">Ready to get started?</h3>
          <p className="mb-4">Sign up now to buy or sell your car with Cruise Motors!</p>
          <button className="bg-white text-blue-700 font-bold px-6 py-2 rounded hover:bg-blue-100 transition">
            Join Now
          </button>
        </div>
      </main>
    </>
  );
}