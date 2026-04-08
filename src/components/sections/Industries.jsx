     // src/components/sections/Industries.jsx

import { motion } from 'framer-motion';
import {
  Plane,
  Pill,
  Factory,
  Cpu,
  HeartPulse,
  Cog,
  DollarSign,
  Building2,
  Truck,
  ShoppingCart,
} from 'lucide-react';

const industries = [
  { icon: Plane, name: 'Aerospace' },
  { icon: Pill, name: 'Pharmaceuticals' },
  { icon: Factory, name: 'Manufacturing' },
  { icon: Cpu, name: 'Technology' },
  { icon: HeartPulse, name: 'Healthcare' },
  { icon: Cog, name: 'Engineering' },
  { icon: DollarSign, name: 'Finance' },
  { icon: Building2, name: 'Construction' },
  { icon: Truck, name: 'Logistics' },
  { icon: ShoppingCart, name: 'Retail' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Industries() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-b from-gray-950 to-black text-white">
      {/* Diagonal red lines background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-transparent to-red-600/10 transform -rotate-12 scale-150 translate-x-[-15%] translate-y-[-10%]" />
        <div className="absolute inset-0 bg-gradient-to-tl from-red-700/5 via-transparent to-transparent transform rotate-45 scale-125" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14 md:mb-18">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Industries <span className="text-red-500">We Serve</span>
          </h2>
          <p className="mt-4 md:mt-5 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Connecting elite talent to transformative opportunities across diverse sectors
          </p>
        </div>

        {/* Industries Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 lg:gap-10"
        >
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              variants={itemVariants}
              className="group relative flex flex-col items-center text-center"
            >
              <div className="relative mb-5">
                {/* Glow background on hover */}
                <div className="absolute inset-0 bg-red-900/10 rounded-full blur-xl opacity-0 group-hover:opacity-70 transition-opacity duration-500 scale-150" />

                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-gray-800 to-white-900 flex items-center justify-center border border-red-900/100 group-hover:border-red-600/60 group-hover:shadow-xl group-hover:shadow-red-900/30 transition-all duration-300">
                  <industry.icon className="w-10 h-10 sm:w-12 sm:h-12 text-white-500 group-hover:text-red-400 transition-colors" strokeWidth={1.8} />
                </div>
              </div>

              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white group-hover:text-red-400 transition-colors">
                {industry.name}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}