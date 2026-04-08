// src/components/sections/WhyChooseUs.jsx
import { motion } from 'framer-motion';
import {
  Shield,           // ← changed from ShieldCheck → this exists
  Rocket,
  UsersRound,
  Clock,
  Target,
  Handshake,
} from 'lucide-react';

const reasons = [
  {
    icon: Shield,
    title: 'Trusted & Verified Talent',
    description:
      'Every candidate goes through rigorous multi-stage verification, skill assessment, and reference checks — ensuring only top 5% quality.',
  },
  {
    icon: Rocket,
    title: 'Fastest Time-to-Hire',
    description:
      'Average time-to-hire of 7–14 days — powered by AI matching, pre-vetted pools, and streamlined interview scheduling.',
  },
  {
    icon: UsersRound,
    title: 'Dedicated Industry Specialists',
    description:
      'Our recruiters are domain experts in your sector — they speak your language and understand your technical & business needs.',
  },
  {
    icon: Clock,
    title: '24/7 Global Support',
    description:
      'Round-the-clock assistance across time zones — instant responses, real-time candidate updates, and crisis replacement within 48 hours.',
  },
  {
    icon: Target,
    title: 'Precision Matching',
    description:
      'AI + human intelligence hybrid model — 92%+ placement success rate with near-perfect skill, culture, and salary alignment.',
  },
  {
    icon: Handshake,
    title: 'Risk-Free & Transparent',
    description:
      'No placement = no fee. Clear pricing, no hidden costs, 90-day replacement guarantee, and complete candidate ownership post-hire.',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.4,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
    },
  },
};

export default function WhyChooseUs() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-b from-red-50 via-white to-red-50/40">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80')`,
          }}
        />
        {/* Red tint overlay + blur for readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-50/80 via-white/75 to-red-50/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14 md:mb-18">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900">
            Why <span className="text-red-600">Choose Us</span>
          </h2>
          <p className="mt-5 text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            We don't just fill positions — we deliver strategic talent that drives real business results.
          </p>
        </div>

        {/* Cards Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10"
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              variants={item}
              className="group relative bg-white/95 backdrop-blur-md rounded-2xl border border-red-100/80 overflow-hidden hover:border-red-300 hover:shadow-2xl hover:shadow-red-200/30 transition-all duration-400 flex flex-col"
            >
              {/* Top accent line */}
              <div className="h-1.5 bg-gradient-to-r from-red-500 via-red-600 to-rose-500 w-full" />

              <div className="p-7 md:p-9 flex flex-col flex-grow">
                <div className="mb-6">
                  <reason.icon
                    className="h-12 w-12 md:h-14 md:w-14 text-red-600/90 group-hover:text-red-700 transition-colors duration-400"
                    strokeWidth={1.7}
                  />
                </div>

                <h3 className="text-xl md:text-2xl font-semibold mb-4 text-gray-900 group-hover:text-red-700 transition-colors">
                  {reason.title}
                </h3>

                <p className="text-gray-700 leading-relaxed text-base md:text-lg flex-grow">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}