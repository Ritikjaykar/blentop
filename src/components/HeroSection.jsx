import React, { useEffect, useState, useRef } from "react";
import background from "../assets/me-bg.svg";
import logo from "../assets/logo.svg";
import speedcatHero from "../assets/speedcat-hero.webp";
import carlMockup from "../assets/CarlMockup.webp";
import noLimitsCircle from "../assets/no-limits-circle.svg";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import "swiper/css";
import "swiper/css/pagination";

// register GSAP plugin once
gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  // Typing effect
  const wordsTyping = ["Building The Future of"];
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loop, setLoop] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const typingSpeed = 100;
  const deletingDelay = 2000;

  useEffect(() => {
    const currentWord = wordsTyping[loop % wordsTyping.length];
    let typingTimeout;

    if (!isDeleting && charIndex < currentWord.length) {
      typingTimeout = setTimeout(() => {
        setText(currentWord.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }, typingSpeed);
    } else if (isDeleting && charIndex > 0) {
      typingTimeout = setTimeout(() => {
        setText(currentWord.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      }, typingSpeed / 2);
    } else {
      if (!isDeleting && charIndex === currentWord.length) {
        typingTimeout = setTimeout(() => setIsDeleting(true), deletingDelay);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setLoop((prev) => (prev + 1) % wordsTyping.length);
      }
    }

    return () => clearTimeout(typingTimeout);
  }, [charIndex, isDeleting, loop]);

  // Projects
  const projects = [
    {
      bg: carlMockup,
      categories: ["UI/UX design", "Website Development"],
      title: "Zerogateway",
      description:
        "Unlock access to QR code, payment links, plugin, and APIs, enabling you to seamlessly accept both free and unlimited payments.",
    },
    {
      bg: speedcatHero,
      categories: ["UI/UX design", "Website Development", "Video Animation"],
      title: "Cricblaze",
      description:
        "CricBlaze is the best live cricket score app that delivers real-time cricket scores, updates, and live match action.",
    },
    {
      bg: carlMockup,
      categories: ["UI/UX design", "Website Development"],
      title: "Zerogateway",
      description:
        "Unlock access to QR code, payment links, plugin, and APIs, enabling you to seamlessly accept both free and unlimited payments.",
    },
    {
      bg: speedcatHero,
      categories: ["UI/UX design", "Website Development", "Video Animation"],
      title: "Cricblaze",
      description:
        "CricBlaze is the best live cricket score app that delivers real-time cricket scores, updates, and live match action.",
    },
  ];

  // Scoped scroll animation for rotating circle
  const aboutRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"],
  });
  const rotateCircle = useTransform(scrollYProgress, [0, 1], [0, 300]);

  // Manual layout tweaks
  const textShift = -240;
  const circleSize = 440;
  const circleTop = 200;
  const circleLeft = -200;

  // Word-based Text Reveal Animation - matching your HTML example
  useEffect(() => {
    const target = document.querySelector('.mancss-text-reveal');
    
    if (target) {
      // Split text into words
      const words = target.textContent.trim().split(' ');
      
      // Clear original text and create word spans
      target.innerHTML = '';
      
      const wordSpans = words.map((word, index) => {
        const span = document.createElement('span');
        span.className = 'mancss-tra-word';
        span.textContent = word + ' ';
        span.style.opacity = '0.1';
        span.style.transition = 'opacity 0.3s ease';
        target.appendChild(span);
        return span;
      });

      // Create scroll trigger animation
      gsap.timeline({
        scrollTrigger: {
          trigger: target,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress;
            const totalWords = wordSpans.length;
            
            wordSpans.forEach((span, index) => {
              const wordProgress = (index / totalWords);
              
              if (progress > wordProgress) {
                const fadeProgress = Math.min(1, (progress - wordProgress) / (1 / totalWords));
                const opacity = 0.1 + (0.9 * fadeProgress);
                span.style.opacity = opacity.toString();
              } else {
                span.style.opacity = '0.1';
              }
            });
          }
        }
      });
    }

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="w-full text-white relative">
      {/* Header */}
      <header className="flex justify-between items-center px-4 md:px-10 py-7 absolute top-0 left-0 w-full z-50">
        <img src={logo} alt="blentops logo" className="h-8 md:h-10 w-auto" />
        <div className="flex flex-col gap-[9px] cursor-pointer">
          <div className="w-8 md:w-10 h-[2px] bg-white"></div>
          <div className="w-8 md:w-10 h-[2px] bg-white"></div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="flex flex-col justify-center items-center px-4 text-center pt-32 pb-20 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${background})`, minHeight: "100vh" }}
      >
        <h1 className="text-[36px] md:text-8xl font-bold leading-tight mb-6 min-h-[150px]">
          <span className="bg-[#FA2452] px-1 py-1 inline-block">{text}</span>
          <br />
          <span className="mt-2 block">Digital Products.</span>
        </h1>
        <p className="text-gray-300 leading-snug text-lg md:text-[26px] max-w-[90%] md:max-w-[75%] mx-auto tracking-wide">
          We create innovative, scalable, and secure digital platforms that
          transform industries and enhance user experiences across fintech,
          gaming, and sports technology.
        </p>
        <a
          href="#"
          className="group inline-flex items-center gap-3 mt-10 mb-[80px] px-6 md:px-7 py-3 border border-white rounded-full relative overflow-hidden hover:bg-white hover:text-black transition-all duration-300"
        >
          <span className="text-base md:text-xl z-10 font-poppins">
            KNOW MORE
          </span>
          <span className="relative w-6 h-6 overflow-hidden flex items-center justify-start">
            <ArrowUpRight className="absolute left-0 text-white transition-transform duration-300 group-hover:translate-x-full" />
            <ArrowUpRight className="absolute left-full text-black transition-transform duration-300 group-hover:-translate-x-full" />
          </span>
        </a>

        {/* News Ticker */}
        <div className="bg-black overflow-hidden w-full absolute bottom-0 left-0 group">
          <div className="flex items-center gap-10 md:gap-20 animate-scroll whitespace-nowrap text-xs md:text-sm py-3 px-4 group-hover:[animation-play-state:paused]">
            <span>🚀 CricBlaze becomes official partner for major cricket league</span>
            <span>🚀 Blentops raises Series A funding to expand product portfolio</span>
            <span>🚀 ZeroGateway processes over 1M transactions in first quarter</span>
            <span>🚀 Consider11 launches new fantasy cricket features</span>
          </div>
        </div>
      </section>

      {/* Selected Work Slider */}
      <section style={{ backgroundColor: "#0e0e0e" }} className="py-24">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          loop
          autoplay={{ delay: 4000 }}
          pagination={{ clickable: true }}
          breakpoints={{ 768: { slidesPerView: 2 } }}
          className="px-6 pb-12"
        >
          {projects.map((project, idx) => (
            <SwiperSlide key={idx}>
              <div
                className="relative rounded-xl overflow-hidden group min-h-[50vw] md:min-h-[25vw] bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundImage: `url(${project.bg})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent p-4 flex flex-wrap gap-2 items-start">
                  {project.categories.map((cat, i) => (
                    <span
                      key={i}
                      className="text-xs uppercase font-light bg-black bg-opacity-50 px-2 py-1 rounded text-white"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                  <h4 className="text-lg md:text-xl font-light mb-1 text-white">
                    {project.title}
                  </h4>
                  <p className="text-xs md:text-sm text-gray-300">
                    {project.description}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <h2
          className="text-left mb-6 px-6 hover:text-red-500 transition-colors duration-300 text-lg md:text-[25px] font-light"
          style={{ lineHeight: "42px", fontFamily: "'Poppins', sans-serif" }}
        >
          Our Portfolio of Success
        </h2>

        <div
          className="border-t w-[98%] mt-16 mb-8 ml-4"
          style={{ borderColor: "rgba(236,72,153,0.1)" }}
        />
      </section>

      {/* About Us Section */}
      <section
        ref={aboutRef}
        style={{ backgroundColor: "#0e0e0e" }}
        className="px-6 lg:px-16 flex flex-col lg:flex-row items-start gap-6 lg:gap-0 relative min-h-screen"
      >
        {/* Left */}
        <div className="shrink-0 flex flex-col items-start relative">
          <div className="text-left mb-4 space-y-[7px] -translate-x-0 lg:-translate-x-5">
            <span
              className="text-pink-500 text-xs sm:text-sm lg:text-base uppercase tracking-wider"
              style={{ lineHeight: "20px" }}
            >
              WHAT WE DO
            </span>
            <h2 className="font-light text-lg sm:text-2xl lg:text-[36px] leading-snug text-white mt-[5px]">
              About Us
            </h2>
          </div>

          {/* Rotating Circle */}
          <div className="relative w-[300px] sm:w-[400px] lg:w-[580px] h-[300px] sm:h-[400px] lg:h-[580px]">
            <motion.img
              src={noLimitsCircle}
              alt="No Limits Circle"
              className="absolute"
              style={{
                width: `${circleSize}px`,
                height: `${circleSize}px`,
                top: circleTop,
                left: circleLeft,
                rotate: rotateCircle,
              }}
            />
          </div>
        </div>

        {/* Right - Updated with reveal-type animation */}
        <div
          className="flex-1 text-left lg:pt-8"
          style={{ marginLeft: `${textShift}px` }}
        >
        <p
        className="mancss-text-reveal text-[30px] sm:text-[40px] md:text-[50px] lg:text-[60px] xl:text-[70px] leading-[1.1] mb-8 max-w-[1200px]"
        style={{ 
          wordSpacing: "0.1em", 
          fontFamily: "'Poppins', sans-serif",
          fontWeight: "200 !important",
          letterSpacing: "-0.02em"
        }}
          >
            We are disruptors, a creative marketing agency that redefines the norm and crafts experiences that resonate. To lead, you need to be distinct and timelessly impactful— BLENTOPS is here to elevate your story. Together, we don't just make your brand unforgettable; we ensure it stands the test of time with powerful, lasting influence.
          </p>

          <a
            href="#"
            className="inline-flex items-center gap-3 border border-[#EC4899] px-6 py-3 rounded-full text-[#EC4899] hover:bg-[#EC4899] hover:text-black transition-all duration-300"
          >
            <span className="text-sm uppercase tracking-widest">About</span>
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}