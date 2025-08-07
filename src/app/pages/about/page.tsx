"use client";
import Header from "../../components/header";
import { useState } from "react";

const carImages = [
  "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1461632830798-3adb3034e4c8?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1511918984145-48de785d4c4e?auto=format&fit=crop&w=800&q=80",
];

export default function About() {
  const [slide, setSlide] = useState(0);

  const nextSlide = () => setSlide((slide + 1) % carImages.length);
  const prevSlide = () => setSlide((slide - 1 + carImages.length) % carImages.length);

  return (
    <>
      <Header />
      <main className="p-4 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-700 mb-2">About Us</h1>
        <p className="mb-6 text-gray-700">
          Welcome to Cruise Motors! We are passionate about connecting people with their dream cars. 
          Our team is dedicated to providing the best car buying and selling experience, with a wide selection of vehicles and top-notch customer service.
        </p>

        <div className="relative w-full max-w-xl mx-auto mb-8 rounded-lg overflow-hidden shadow-lg">
          <img
            src={carImages[slide]}
            alt={`Car ${slide + 1}`}
            className="w-full h-64 object-cover transition-all duration-500"
          />
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-blue-700 rounded-full p-2 shadow"
            aria-label="Previous"
          >
            &#8592;
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-blue-700 rounded-full p-2 shadow"
            aria-label="Next"
          >
            &#8594;
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
            {carImages.map((_, idx) => (
              <span
                key={idx}
                className={`block w-3 h-3 rounded-full ${idx === slide ? "bg-blue-600" : "bg-gray-300"}`}
              />
            ))}
          </div>
        </div>

        <section className="bg-blue-50 rounded-lg p-6 shadow mb-8">
          <h2 className="text-xl font-semibold mb-2 text-blue-800">Why Choose Cruise Motors?</h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-1">
            <li>Wide selection of new and used cars</li>
            <li>Trusted by thousands of happy customers</li>
            <li>Easy and secure buying/selling process</li>
            <li>Expert advice and support</li>
          </ul>
        </section>

      </main>
    </>
  );
}
