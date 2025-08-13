import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Rooms & Apartment",
    subtitle: "Figma ipsum component variant main layer.",
    icon: "🏨",
  },
  {
    title: "Sports & Gaming",
    subtitle: "Figma ipsum component variant main layer.",
    icon: "🏆",
    highlight: true,
  },
  {
    title: "Food & Restaurant",
    subtitle: "Figma ipsum component variant main layer.",
    icon: "🍴",
  },
  {
    title: "Spa & Fitness",
    subtitle: "Figma ipsum component variant main layer.",
    icon: "🧖",
  },
  {
    title: "Event & Party",
    subtitle: "Figma ipsum component variant main layer.",
    icon: "🥂",
  },
  {
    title: "GYM & Yoga",
    subtitle: "Figma ipsum component variant main layer.",
    icon: "💪",
  },
];

export default function Services() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading
      gsap.from(headingRef.current, {
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power3.out",
      });

      // Animate cards
      cardsRef.current.forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          y: 50,
          duration: 1,
          ease: "power3.out",
          delay: index * 0.1,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-16 px-6 md:px-20 bg-[url('/services-bg.jpg')] bg-cover bg-center bg-no-repeat"
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 text-white">
        {/* Title Section */}
        <div ref={headingRef} className="text-center mb-12">
          <p className="uppercase tracking-wide text-orange-300">— Our Services —</p>
          <h2 className="text-4xl font-bold">
            Explore Our <span className="text-orange-500">Services</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className={`p-8 text-center rounded-lg border transition-all duration-300 transform hover:scale-105 hover:shadow-2xl cursor-pointer bg-white text-gray-900`}
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
              <p className="text-sm text-gray-600">{service.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
