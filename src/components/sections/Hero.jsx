// // // src/components/hero/Hero.jsx
// // import React from "react";

// // const Hero = () => {
// //   return (
// //     <section
// //       className="relative min-h-screen flex items-center overflow-hidden"
// //       aria-labelledby="hero-title"
// //     >
// //       {/* Background */}
// //       <div className="absolute inset-0 z-0">
// //         <img
// //           src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=80"
// //           alt="Professional business meeting representing staffing and consulting"
// //           className="w-full h-full object-cover"
// //           loading="eager"
// //         />
// //         <div className="absolute inset-0 bg-black/70"></div>
// //       </div>

// //       {/* Content */}
// //       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-24 w-full">
// //         <div className="max-w-3xl text-center lg:text-left">
// //           {/* Small label */}
// //           <p className="text-sm uppercase tracking-widest text-red-500 font-semibold mb-4">
// //             Hiregenyx
// //           </p>

// //           {/* Main heading */}
// //           <h1
// //             id="hero-title"
// //             className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
// //           >
// //             Staffing & Proposal
// //             <br />
// //             <span className="text-red-500">Excellence</span> for Growth
// //           </h1>

// //           {/* Subtitle */}
// //           <p className="mt-6 text-lg md:text-xl text-gray-300 leading-relaxed">
// //             We help organizations scale faster with staff augmentation, RPO and
// //             proposal development — simple, reliable, and results-driven.
// //           </p>

// //           {/* Buttons */}
// //           <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
// //             <a
// //               href="#contact"
// //               className="inline-flex items-center justify-center px-8 py-4 text-base md:text-lg font-semibold text-white bg-red-600 hover:bg-red-700 rounded-full transition-colors duration-300"
// //               aria-label="Contact Hiregenyx"
// //             >
// //               Get Started
// //             </a>

// //             <a
// //               href="#about"
// //               className="inline-flex items-center justify-center px-8 py-4 text-base md:text-lg font-semibold text-white border border-white/40 hover:bg-white/10 rounded-full transition-colors duration-300"
// //               aria-label="Learn more about Hiregenyx"
// //             >
// //               Know More
// //             </a>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Scroll indicator */}
// //       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
// //         <svg
// //           className="w-8 h-8 text-red-500"
// //           fill="none"
// //           stroke="currentColor"
// //           viewBox="0 0 24 24"
// //         >
// //           <path
// //             strokeLinecap="round"
// //             strokeLinejoin="round"
// //             strokeWidth={2}
// //             d="M19 14l-7 7m0 0l-7-7m7 7V3"
// //           />
// //         </svg>
// //       </div>
// //     </section>
// //   );
// // };

// // export default Hero;



// // src/components/hero/Hero.jsx
// // import React, { useEffect, useState } from "react";

// // const slides = [
// //   {
// //     image:
// //       "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=80",
// //     title: "Staffing Excellence",
// //     subtitle: "Scale your team with confidence and speed.",
// //   },
// //   {
// //     image:
// //       "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1920",
// //     title: "Proposal Development",
// //     subtitle: "Win more contracts with expert proposal support.",
// //   },
// //   {
// //     image:
// //       "https://images.unsplash.com/photo-1556761175-129418cb2dfe?w=1920&q=80",
// //     title: "RPO & Staff Augmentation",
// //     subtitle: "Flexible hiring solutions tailored to your goals.",
// //   },
// // ];

// // const rotatingTexts = [
// //   "Staff Augmentation",
// //   "RPO Services",
// //   "Proposal Development",
// //   "Strategic Hiring",
// // ];

// // const Hero = () => {
// //   const [currentSlide, setCurrentSlide] = useState(0);
// //   const [currentText, setCurrentText] = useState(0);

// //   // Background carousel
// //   useEffect(() => {
// //     const slideInterval = setInterval(() => {
// //       setCurrentSlide((prev) => (prev + 1) % slides.length);
// //     }, 5000); // change bg every 5s

// //     return () => clearInterval(slideInterval);
// //   }, []);

// //   // Rotating text
// //   useEffect(() => {
// //     const textInterval = setInterval(() => {
// //       setCurrentText((prev) => (prev + 1) % rotatingTexts.length);
// //     }, 2500); // change text every 2.5s

// //     return () => clearInterval(textInterval);
// //   }, []);

// //   return (
// //     <section
// //       className="relative min-h-screen flex items-center overflow-hidden"
// //       aria-labelledby="hero-title"
// //     >
// //       {/* Background Carousel */}
// //       <div className="absolute inset-0 z-0">
// //         {slides.map((slide, index) => (
// //           <img
// //             key={index}
// //             src={slide.image}
// //             alt={slide.title}
// //             className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
// //               index === currentSlide ? "opacity-100" : "opacity-0"
// //             }`}
// //             loading={index === 0 ? "eager" : "lazy"}
// //           />
// //         ))}
// //         <div className="absolute inset-0 bg-black/70"></div>
// //       </div>

// //       {/* Content */}
// //       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-24 w-full">
// //         <div className="max-w-3xl text-center lg:text-left">
// //           {/* Small label */}
// //           <p className="text-sm uppercase tracking-widest text-red-500 font-semibold mb-4">
// //             Hiregenyx
// //           </p>

// //           {/* Main SEO Heading */}
// //           <h1
// //             id="hero-title"
// //             className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
// //           >
// //             We Deliver{" "}
// //             <span className="text-red-500 transition-all duration-500">
// //               {rotatingTexts[currentText]}
// //             </span>
// //             <br />
// //             for Growing Businesses
// //           </h1>

// //           {/* Subtitle (SEO friendly real text) */}
// //           <p className="mt-6 text-lg md:text-xl text-gray-300 leading-relaxed">
// //             We help organizations scale faster with staff augmentation, RPO and
// //             proposal development — simple, reliable, and results-driven
// //             solutions.
// //           </p>

// //           {/* Buttons */}
// //           <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
// //             <a
// //               href="#contact"
// //               className="inline-flex items-center justify-center px-8 py-4 text-base md:text-lg font-semibold text-white bg-red-600 hover:bg-red-700 rounded-full transition-colors duration-300"
// //               aria-label="Contact Hiregenyx"
// //             >
// //               Get Started
// //             </a>

// //             <a
// //               href="#services"
// //               className="inline-flex items-center justify-center px-8 py-4 text-base md:text-lg font-semibold text-white border border-white/40 hover:bg-white/10 rounded-full transition-colors duration-300"
// //               aria-label="View Hiregenyx services"
// //             >
// //               View Services
// //             </a>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Scroll indicator */}
// //       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
// //         <svg
// //           className="w-8 h-8 text-red-500"
// //           fill="none"
// //           stroke="currentColor"
// //           viewBox="0 0 24 24"
// //         >
// //           <path
// //             strokeLinecap="round"
// //             strokeLinejoin="round"
// //             strokeWidth={2}
// //             d="M19 14l-7 7m0 0l-7-7m7 7V3"
// //           />
// //         </svg>
// //       </div>
// //     </section>
// //   );
// // };

// // export default Hero;


// src/components/hero/Hero.jsx
import React, { useEffect, useState } from "react";

const slides = [
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=80",
  "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1920",
  "https://wp-images-soyummy.s3.amazonaws.com/wp-content/uploads/2019/07/07040801/White-House-900x609.jpg",
];

const words = [
  "Staff Augmentation",
  "RPO Services",
  "Proposal Development",
  "Strategic Hiring",
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Background carousel
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(slideInterval);
  }, []);

  // Typing effect
  useEffect(() => {
    const currentWord = words[wordIndex];
    const speed = isDeleting ? 60 : 110;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentWord.substring(0, displayText.length + 1));
        if (displayText === currentWord) {
          setTimeout(() => setIsDeleting(true), 1200);
        }
      } else {
        setDisplayText(currentWord.substring(0, displayText.length - 1));
        if (displayText === "") {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, wordIndex]);

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-labelledby="hero-title"
    >
      {/* Background Carousel */}
      <div className="absolute inset-0 z-0">
        {slides.map((img, i) => (
          <img
            key={i}
            src={img}
            alt="Professional business background for Hiregenyx"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              i === currentSlide ? "opacity-100" : "opacity-0"
            }`}
            loading={i === 0 ? "eager" : "lazy"}
          />
        ))}
        {/* Dark + subtle red brand overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-red-900/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-24 w-full">
        <div className="max-w-3xl text-center lg:text-left">
          {/* Small label */}
          <p className="text-xs uppercase tracking-widest text-red-400 font-semibold mb-3">
            Hiregenyx
          </p>

          {/* Main SEO Heading (slightly smaller) */}
          <h1
            id="hero-title"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
          >
            We Deliver{" "}
            <span className="text-red-500">
              {displayText}
              <span className="animate-pulse">|</span>
            </span>
            <br />
            for Growing Businesses
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base md:text-lg text-gray-300 leading-relaxed">
            We help organizations scale faster with staff augmentation, RPO and
            proposal development — simple, reliable, and results-driven
            solutions.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm md:text-base font-semibold text-white bg-red-600 hover:bg-red-700 rounded-full transition-colors duration-300"
            >
              Get Started
            </a>

            <a
              href="/services"
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm md:text-base font-semibold text-white border border-white/40 hover:bg-white/10 rounded-full transition-colors duration-300"
            >
              View Services
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <svg
          className="w-7 h-7 text-red-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;

