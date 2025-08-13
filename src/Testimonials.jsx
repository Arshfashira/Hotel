import React from "react";

const testimonials = [
  {
    quote: "Nobis voluptatem magni doloribus voluptate culpa dolor est neque.",
    name: "Rita O’Conner",
    email: "Sandrine.Luettgen@gmail.com",
  },
  {
    quote: "Voluptate culpa dolor est neque, voluptas magni.",
    name: "Woodrow McCullough",
    email: "Idell.Hoppe86@yahoo.com",
  },
  {
    quote: "Doloribus voluptate culpa dolor est neque.",
    name: "Veronica Hessel",
    email: "Valentin.Homenick@gmail.com",
  },
  {
    quote: "Dolor est neque nobis voluptatem magni.",
    name: "George Heaney",
    email: "Liliana.Howell85@hotmail.com",
  },
];

export default function Testimonial() {
  return (
    <section className="py-16 px-6 md:px-20 bg-white text-center">
      <p className="text-gray-500 uppercase tracking-wide mb-4">— Testimonial —</p>
      <h2 className="text-3xl md:text-4xl font-bold mb-10">
        What People <span className="text-orange-500">Say?</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {testimonials.map((t, index) => (
          <div
            key={index}
            className="bg-gray-50 text-gray-900 p-6 rounded-lg shadow-md border hover:shadow-lg transition-all duration-300"
          >
            <div className="text-5xl text-orange-500 mb-4">“</div>
            <p className="text-sm mb-4 italic">"{t.quote}"</p>
            <p className="font-semibold">{t.name}</p>
            <p className="text-sm text-gray-600">{t.email}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
