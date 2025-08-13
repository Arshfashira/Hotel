import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: false,
            toggleActions: "play reverse play reverse",
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="bg-black py-14 px-6 md:px-20 text-white"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
        {/* Brand Info */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Just<span className="text-orange-500">Stay</span>
          </h2>
          <p className="text-sm text-gray-400 mb-2">
            Recusandae quos nesciunt veniam eum quia
          </p>
          <p className="text-sm text-gray-400">shaikhsaad256@gmail.com</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-md font-semibold mb-3 text-white">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              { name: "Home", href: "#home" },
              { name: "About", href: "#about" },
              { name: "Rooms", href: "#rooms" },
              { name: "Services", href: "#services" },
            ].map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.href}
                  className="hover:text-orange-500 transition text-gray-400 scroll-smooth"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter + Social */}
        <div>
          <h3 className="text-md font-semibold mb-3 text-white">
            Subscribe to our newsletter
          </h3>
          <form className="flex flex-col sm:flex-row items-center gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-orange-500 text-white px-5 py-2 rounded hover:bg-orange-600 transition"
            >
              Subscribe
            </button>
          </form>

          <div className="flex space-x-4 mt-6 text-lg">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
              (Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="text-gray-400 hover:text-orange-500 transition"
                >
                  <Icon />
                </a>
              )
            )}
          </div>
        </div>
      </div>

      <div className="text-center text-sm text-gray-600 border-t border-gray-800 pt-6">
        © {new Date().getFullYear()} JustStay. All rights reserved.
      </div>
    </footer>
  );
}
