// src/components/sections/CTA.jsx

import { motion } from 'framer-motion';
import { ArrowRight, PhoneCall } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Animated Gradient Background */}
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          background:
            'linear-gradient(120deg, #020617, #450a0a, #7f1d1d, #020617)',
          backgroundSize: '300% 300%',
        }}
      />

      {/* Subtle Glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.2),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="relative bg-white/95 backdrop-blur-xl rounded-3xl border border-red-200/30 shadow-2xl shadow-red-500/20 overflow-hidden"
        >
          {/* Top Accent Line */}
          <div className="h-1.5 bg-gradient-to-r from-red-500 to-red-600 w-full" />

          <div className="p-10 md:p-14 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left Content */}
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
                Ready to <span className="text-red-600">Accelerate Your Growth</span>?
              </h2>
              <p className="mt-4 text-lg text-slate-600 max-w-xl">
                Whether you need top-tier talent, proposal support, or strategic consulting,
                our experts are ready to help you win more business and scale with confidence.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-red-500/40"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </a>

                <a
                  href="tel:+1234567890"
                  className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-slate-900/40"
                >
                  <PhoneCall className="w-5 h-5" />
                  Talk to Sales
                </a>
              </div>
            </div>

            {/* Right Visual / Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-200">
                <div className="text-3xl md:text-4xl font-extrabold text-red-600">
                  500+
                </div>
                <p className="mt-1 text-slate-600 text-sm md:text-base">
                  Successful Placements
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-200">
                <div className="text-3xl md:text-4xl font-extrabold text-red-600">
                  250+
                </div>
                <p className="mt-1 text-slate-600 text-sm md:text-base">
                  Clients Served
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-200">
                <div className="text-3xl md:text-4xl font-extrabold text-red-600">
                  10+
                </div>
                <p className="mt-1 text-slate-600 text-sm md:text-base">
                  Years Experience
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-200">
                <div className="text-3xl md:text-4xl font-extrabold text-red-600">
                  98%
                </div>
                <p className="mt-1 text-slate-600 text-sm md:text-base">
                  Client Satisfaction
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
