import React from "react";

const titles = ["History", "Why Choose Us", "Experience", "Facilities"];
const bgClasses = [
  "bg-[url('/history.jpg')]",
  "bg-[url('/why.jpg')]",
  "bg-[url('/experience.jpg')]",
  "bg-[url('/facilities.jpg')]",
];

export default function About() {
  return (
    <section
      id="about"
      className="grid grid-cols-1 md:grid-cols-2 w-full h-screen"
      role="region"
      aria-label="About Grid"
    >
      {titles.map((title, index) => (
        <div
          key={index}
          className={`
            relative bg-cover bg-center border-8 m-2 border-white rounded-xl 
            overflow-hidden transform transition duration-700 ease-in-out 
            hover:scale-105 hover:shadow-xl
            opacity-100 scale-100
            ${bgClasses[index]}
          `}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="relative z-10 text-white text-center px-6 flex flex-col justify-center items-center h-full">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 text-orange-400">{title}</h2>
            <p className="text-sm md:text-base max-w-sm mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit
              natus praesentium veniam adipisci ullam temporibus.
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
