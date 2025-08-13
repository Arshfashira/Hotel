// src/gsapConfig.js
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugins here once
gsap.registerPlugin(ScrollTrigger);

// Optionally export gsap and plugins (if needed elsewhere)
export { gsap, ScrollTrigger };
