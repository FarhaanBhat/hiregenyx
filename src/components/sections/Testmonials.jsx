// src/components/sections/Testimonials.jsx

import { motion, useAnimationControls } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      "The quality of candidates you deliver and your ability to match them perfectly with our needs is unmatched. Your professionalism, reliability, and commitment to excellence have set a new standard in recruitment.",
    name: "William Anderson",
    title: "Director of Human Resources",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
  },
  {
    quote:
      "Your approach to recruitment is innovative and effective, consistently providing outstanding candidates who are a perfect fit. The meticulous attention to detail and passion you bring are evident in the results.",
    name: "James Carter",
    title: "Director of Operations",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80",
  },
  {
    quote:
      "Exceptional service. They understood our niche requirements immediately and provided candidates who not only met but exceeded expectations. Fast turnaround and excellent communication.",
    name: "Priya Malhotra",
    title: "Talent Acquisition Lead",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80",
  },
  {
    quote:
      "Reliable partner with outstanding results. Their attention to detail and passion for excellence truly make a difference in our hiring outcomes.",
    name: "Rohan Kapoor",
    title: "Head of Engineering",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80",
  },
];

// Triple duplication for smooth infinite loop
const loopTestimonials = [...testimonials, ...testimonials, ...testimonials];

export default function Testimonials() {
  const CARD_WIDTH = 360; // card width + gap
  const [index, setIndex] = useState(testimonials.length);
  const [isPaused, setIsPaused] = useState(false);
  const controls = useAnimationControls();
  const intervalRef = useRef(null);

  const next = () => setIndex((prev) => prev + 1);
  const prev = () => setIndex((prev) => prev - 1);

  // Infinite loop correction (no visible jump)
  useEffect(() => {
    if (index >= testimonials.length * 2) {
      controls.set({ x: `-${testimonials.length * CARD_WIDTH}px` });
      setIndex(testimonials.length);
    }
    if (index < testimonials.length) {
      controls.set({
        x: `-${(testimonials.length * 2 - 1) * CARD_WIDTH}px`,
      });
      setIndex(testimonials.length * 2 - 1);
    }
  }, [index, controls]);

  // Animate to index
  useEffect(() => {
    controls.start({
      x: `-${index * CARD_WIDTH}px`,
      transition: { type: 'spring', stiffness: 140, damping: 24 },
    });
  }, [index, controls]);

  // Auto-play every 5s
  useEffect(() => {
    if (isPaused) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      next();
    }, 5000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused]);

  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Subtle background glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.15),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white">
            What Our <span className="text-red-500">Clients Say</span>
          </h2>
          <p className="mt-3 text-base md:text-lg text-slate-300">
            Trusted by leaders who rely on us for mission-critical hiring
          </p>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 mb-10">
          <button
            onClick={prev}
            className="p-3 rounded-full bg-white/90 hover:bg-white border border-white/20 shadow-md hover:shadow-red-500/30 transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 text-red-600" />
          </button>

          <button
            onClick={next}
            className="p-3 rounded-full bg-white/90 hover:bg-white border border-white/20 shadow-md hover:shadow-red-500/30 transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 text-red-600" />
          </button>
        </div>

        {/* Carousel */}
        <div
          className="overflow-hidden"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div
            className="flex gap-6 cursor-grab active:cursor-grabbing"
            animate={controls}
            initial={{ x: `-${testimonials.length * CARD_WIDTH}px` }}
            drag="x"
            dragConstraints={{ left: -999999, right: 999999 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) next();
              else if (info.offset.x > 80) prev();
            }}
          >
            {loopTestimonials.map((t, i) => (
              <motion.div
                key={`${t.name}-${i}`}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.98 }}
                className="min-w-[320px] sm:min-w-[340px] max-w-[340px] bg-white/95 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/20 shadow-lg hover:shadow-red-500/20 transition-all duration-300 flex flex-col"
              >
                <div className="p-6 md:p-8 relative flex flex-col flex-grow">
                  {/* Quote icon */}
                  <Quote className="absolute top-5 right-6 w-12 h-12 text-red-500/15" />

                  <p className="text-slate-700 text-sm md:text-base leading-relaxed mb-6 flex-grow relative z-10">
                    “{t.quote}”
                  </p>

                  <div className="flex items-center gap-4 pt-4 border-t border-slate-200">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-red-500/40 flex-shrink-0">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 text-base">
                        {t.name}
                      </h4>
                      <p className="text-slate-500 text-xs">{t.title}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
