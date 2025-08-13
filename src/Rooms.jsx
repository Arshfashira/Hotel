import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const rooms = [
  {
    title: "JUNIOR SUITE",
    price: "$150.00 / per night",
    image: "/room1.jpg",
  },
  {
    title: "EXECUTIVE SUITE",
    price: "$250.00 / per night",
    image: "/room2.jpg",
  },
  {
    title: "SUPER DELUXE",
    price: "$350.00 / per night",
    image: "/room3.jpg",
  },
];

export default function Rooms() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card) => {
        const img = card.querySelector(".room-img");
        const title = card.querySelector(".room-title");
        const price = card.querySelector(".room-price");

        gsap.set([img, title, price], { opacity: 0, y: 40 });

        ScrollTrigger.create({
          trigger: card,
          start: "top 90%",
          once: true,
          onEnter: () => {
            gsap.to(img, {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
            });

            gsap.to([title, price], {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              stagger: 0.15,
              delay: 0.1,
            });
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="rooms" className="bg-gray-100 py-16 px-6 md:px-20">
      <div className="text-center mb-12">
        <p className="text-gray-500 uppercase tracking-wide">— Our Rooms —</p>
        <h2 className="text-4xl font-bold">
          Explore Our <span className="text-orange-500">Rooms</span>
        </h2>
      </div>

      {/* Carousel Layout */}
      <div className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6">
        {rooms.map((room, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className="snap-start min-w-[80%] sm:min-w-[45%] lg:min-w-[30%] bg-white shadow-md rounded overflow-hidden transform transition duration-300"
          >
            <div className="overflow-hidden">
              <img
                src={room.image}
                alt={room.title}
                className="room-img w-full h-56 object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="p-4 text-center">
              <h3 className="room-title text-lg font-semibold mb-2">{room.title}</h3>
              <p className="room-price text-gray-700 text-sm">{room.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
