// // src/pages/AboutUs.jsx
// import { motion } from 'framer-motion';
// import { Target, Eye, Users, Award, Zap, Heart, Calendar, MapPin } from 'lucide-react';

// export default function AboutUs() {
//   return (
//     <>
//       {/* Hero Section */}
//       <section className="pt-24 pb-16 bg-gradient-to-br from-gray-950 to-black text-white">
//         <div className="max-w-5xl mx-auto px-5 text-center">
//           <motion.h1 
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="text-5xl md:text-6xl font-bold tracking-tighter mb-6"
//           >
//             About <span className="text-red-500">HireGenyx</span>
//           </motion.h1>
//           <motion.p 
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.3 }}
//             className="text-xl text-gray-300 max-w-2xl mx-auto"
//           >
//             We are redefining talent acquisition through technology, trust, and exceptional human connection.
//           </motion.p>
//         </div>
//       </section>

//       {/* Our Story */}
//       <section className="py-16 bg-white">
//         <div className="max-w-5xl mx-auto px-5">
//           <div className="grid md:grid-cols-2 gap-12 items-center">
//             <div>
//               <div className="uppercase text-red-600 font-semibold tracking-widest text-sm mb-3">OUR JOURNEY</div>
//               <h2 className="text-3xl font-bold text-gray-900 mb-5">Born from frustration. Built for excellence.</h2>
//               <div className="prose text-gray-600">
//                 <p>In 2021, our founders faced the same problem every growing company faces: slow, expensive, and unreliable hiring.</p>
//                 <p>After spending months on traditional recruiters with poor results, they decided to build something better — a platform that combines AI precision with human insight.</p>
//                 <p>Today, HireGenyx serves over 200+ companies across 15 countries and has placed 2,500+ professionals.</p>
//               </div>
//             </div>
//             <div className="relative">
//               <div className="bg-red-100 aspect-video rounded-2xl"></div>
//               <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl">
//                 <div className="text-5xl font-bold text-red-600">3</div>
//                 <div className="text-sm font-medium">Years of Impact</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Mission & Vision */}
//       <section className="py-16 bg-gray-50">
//         <div className="max-w-5xl mx-auto px-5 grid md:grid-cols-2 gap-8">
//           <motion.div whileHover={{ y: -4 }} className="bg-white p-8 rounded-3xl shadow-sm">
//             <Target className="w-12 h-12 text-red-600 mb-6" />
//             <h3 className="text-2xl font-semibold mb-3">Our Mission</h3>
//             <p className="text-gray-600">
//               To connect exceptional talent with organizations that value excellence, speed, and integrity — creating mutual success.
//             </p>
//           </motion.div>

//           <motion.div whileHover={{ y: -4 }} className="bg-white p-8 rounded-3xl shadow-sm">
//             <Eye className="w-12 h-12 text-red-600 mb-6" />
//             <h3 className="text-2xl font-semibold mb-3">Our Vision</h3>
//             <p className="text-gray-600">
//               To become the most trusted and innovative talent partner globally by 2030, setting new standards in recruitment.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* Values */}
//       <section className="py-16 bg-white">
//         <div className="max-w-5xl mx-auto px-5">
//           <div className="text-center mb-12">
//             <div className="uppercase text-red-600 text-xs font-semibold tracking-widest">OUR VALUES</div>
//             <h3 className="text-3xl font-bold mt-2">What drives us every day</h3>
//           </div>

//           <div className="grid md:grid-cols-3 gap-6">
//             {[
//               { icon: Users, title: "Talent First", desc: "We prioritize candidate experience as much as client success" },
//               { icon: Award, title: "Excellence", desc: "We accept only top 5% talent after rigorous screening" },
//               { icon: Zap, title: "Speed & Efficiency", desc: "Average time-to-hire is 7-14 days" },
//             ].map((item, i) => (
//               <motion.div key={i} whileHover={{ scale: 1.02 }} className="bg-gray-50 p-7 rounded-2xl">
//                 <item.icon className="w-10 h-10 text-red-600 mb-4" />
//                 <h4 className="font-semibold text-lg mb-2">{item.title}</h4>
//                 <p className="text-gray-600 text-sm">{item.desc}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA */}
//       <section className="py-16 bg-red-600">
//         <div className="max-w-3xl mx-auto text-center px-5">
//           <h3 className="text-white text-3xl font-bold mb-4">Ready to experience the difference?</h3>
//           <p className="text-red-100 mb-8">Let's build your dream team together.</p>
//           <motion.a
//             href="/contact"
//             whileHover={{ scale: 1.05 }}
//             className="inline-block bg-white text-red-600 font-semibold px-10 py-4 rounded-xl text-lg"
//           >
//             Get In Touch
//           </motion.a>
//         </div>
//       </section>
//     </>
//   );
// }
// src/pages/AboutUs.jsx
// import { motion } from 'framer-motion';
// import {
//   Target,
//   Eye,
//   Users,
//   Award,
//   Zap,
//   HeartHandshake,
//   Globe,
//   Clock,
//   ShieldCheck,
//   Calendar,
//   Mail,
// } from 'lucide-react';

// const fadeInUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
// };

// const staggerChildren = {
//   hidden: { opacity: 1 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.2 },
//   },
// };

// export default function AboutUs() {
//   return (
//     <div className="min-h-screen bg-gray-950 text-gray-100">

//       {/* ─── DARK HERO ──────────────────────────────────────────────── */}
//       <section className="relative pt-32 pb-40 px-5 md:px-10 overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-black">
//         {/* subtle background effect */}
//         <div className="absolute inset-0 opacity-20 pointer-events-none">
//           <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(239,68,68,0.08),transparent_40%)]" />
//           <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(239,68,68,0.06),transparent_50%)]" />
//         </div>

//         <div className="relative max-w-6xl mx-auto text-center z-10">
//           <motion.h1
//             variants={fadeInUp}
//             initial="hidden"
//             animate="visible"
//             className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6"
//           >
//             About <span className="text-red-600">HireGenyx</span>
//           </motion.h1>

//           <motion.p
//             variants={fadeInUp}
//             initial="hidden"
//             animate="visible"
//             transition={{ delay: 0.3 }}
//             className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-light"
//           >
//             We connect exceptional talent with forward-thinking companies — faster, more reliably, and with genuine care.
//           </motion.p>
//         </div>
//       </section>

//       {/* ─── STORY ───────────────────────────────────────────────────── */}
//       <section className="py-24 px-5 md:px-10 bg-gray-950">
//         <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
//           <motion.div
//             variants={fadeInUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//           >
//             <div className="uppercase text-red-600 text-sm font-semibold tracking-widest mb-4">
//               OUR STORY
//             </div>
//             <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8">
//               Born from frustration.<br className="hidden sm:block" /> Built for excellence.
//             </h2>

//             <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
//               <p>
//                 In 2021 we saw great companies struggling with slow, expensive, and unreliable hiring processes.
//               </p>
//               <p>
//                 Traditional recruiters were inconsistent. Job boards were noisy. Internal teams were burning out.
//               </p>
//               <p>
//                 So we created HireGenyx — a smarter way forward: AI-powered precision + deep human expertise + real care for both candidates and clients.
//               </p>
//               <p className="font-semibold text-white">
//                 Today we help fast-growing companies across 15+ countries hire better and faster.
//               </p>
//             </div>
//           </motion.div>

//           <motion.div
//             variants={fadeInUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="relative rounded-3xl overflow-hidden shadow-2xl shadow-red-950/30 aspect-video bg-gradient-to-br from-gray-800 to-black"
//           >
//             {/* placeholder for real team / office image */}
//             <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
//             <div className="absolute bottom-8 left-8 text-white">
//               <p className="text-2xl font-bold">Since 2021</p>
//               <p className="text-sm opacity-80">Still growing fast</p>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* ─── MISSION + VISION ───────────────────────────────────────── */}
//       <section className="py-24 px-5 md:px-10 bg-gradient-to-b from-gray-950 to-black">
//         <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-16">
//           <motion.div
//             variants={fadeInUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="bg-gray-900/60 backdrop-blur-sm p-10 md:p-12 rounded-3xl border border-gray-800/50 hover:border-red-800/40 transition-colors"
//           >
//             <Target className="w-16 h-16 text-red-600 mb-8" />
//             <h3 className="text-3xl font-bold mb-5">Our Mission</h3>
//             <p className="text-gray-300 text-lg leading-relaxed">
//               To make hiring fast, fair, and human-centered — helping companies build exceptional teams while giving talented people the opportunities they deserve.
//             </p>
//           </motion.div>

//           <motion.div
//             variants={fadeInUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             transition={{ delay: 0.2 }}
//             className="bg-gray-900/60 backdrop-blur-sm p-10 md:p-12 rounded-3xl border border-gray-800/50 hover:border-red-800/40 transition-colors"
//           >
//             <Eye className="w-16 h-16 text-red-600 mb-8" />
//             <h3 className="text-3xl font-bold mb-5">Our Vision</h3>
//             <p className="text-gray-300 text-lg leading-relaxed">
//               To become the most trusted name in global talent acquisition — the first choice for ambitious companies and ambitious professionals worldwide.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* ─── FINAL CTA ───────────────────────────────────────────────── */}
//       <section className="py-24 px-5 md:px-10 bg-black text-white">
//         <div className="max-w-4xl mx-auto text-center">
//           <motion.h3
//             variants={fadeInUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
//           >
//             Ready to hire better?
//           </motion.h3>

//           <motion.p
//             variants={fadeInUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             transition={{ delay: 0.2 }}
//             className="text-xl opacity-90 mb-12 max-w-2xl mx-auto"
//           >
//             Let's talk about your next great hire — faster, smarter, more reliably.
//           </motion.p>

//           <motion.div
//             variants={staggerChildren}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="flex flex-col sm:flex-row justify-center gap-6"
//           >
//             <motion.a
//               variants={fadeInUp}
//               href="/contact"
//               className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-red-600 hover:bg-red-700 text-white font-semibold text-lg rounded-xl shadow-xl hover:shadow-red-900/50 transition-all duration-300"
//             >
//               <Calendar size={22} />
//               Schedule a Call
//             </motion.a>

//             <motion.a
//               variants={fadeInUp}
//               href="mailto:info@hiregenyx.com"
//               className="inline-flex items-center justify-center gap-3 px-10 py-5 border-2 border-red-600 text-red-400 hover:bg-red-950/50 font-semibold text-lg rounded-xl transition-all duration-300"
//             >
//               <Mail size={22} />
//               Send Email
//             </motion.a>
//           </motion.div>
//         </div>
//       </section>
//     </div>
//   );
// }




import { motion } from "framer-motion";
import {
  Target,
  Users,
  Briefcase,
  ShieldCheck,
  Globe,
  TrendingUp,
  HeartHandshake,
  Zap,
  ArrowRight,
} from "lucide-react";

/* Animations */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

export default function AboutUs() {
  return (
    <main className="bg-white text-gray-900 overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative min-h-[80vh] flex items-center">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1920&auto=format&fit=crop"
          alt="Professional corporate team"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.span
              variants={fadeUp}
              className="inline-block mb-4 px-4 py-1.5 rounded-full bg-red-600/10 text-red-500 font-semibold text-sm"
            >
              About HireGenyx
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
            >
              Building high-performing teams for a global future
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl"
            >
              HireGenyx is a modern talent and consulting partner helping organizations
              hire smarter, scale faster, and execute with confidence.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition-all"
              >
                Get in Touch <ArrowRight size={18} />
              </a>
              <a
                href="/services"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/30 hover:bg-white/20 font-semibold px-8 py-4 rounded-xl transition-all"
              >
                Our Services
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= WHO WE ARE ================= */}
      <section className="py-24 px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center"
        >
          <motion.div variants={fadeUp}>
            <span className="text-red-600 text-sm font-semibold tracking-widest uppercase">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-8">
              A strategic partner for modern organizations
            </h2>
            <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
              <p>
                HireGenyx was founded to help companies navigate an increasingly
                competitive and complex talent landscape with clarity and precision.
              </p>
              <p>
                We combine proven recruitment methodologies, domain expertise, and
                technology-driven execution to deliver consistent, scalable results.
              </p>
              <p className="font-semibold text-gray-900">
                Today, we support organizations worldwide with staffing, RPO, and
                consulting solutions designed for long-term growth.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="relative rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1600&auto=format&fit=crop"
              alt="Business collaboration"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* ================= WHAT WE DO ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-12 text-center"
          >
            What We <span className="text-red-600">Do</span>
          </motion.h2>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            <Feature icon={<Target />} title="Strategic Hiring" desc="Hiring strategies aligned with your business objectives." />
            <Feature icon={<Zap />} title="Fast Execution" desc="Optimized processes to reduce time-to-hire without losing quality." />
            <Feature icon={<ShieldCheck />} title="Quality Focus" desc="Every profile is evaluated for long-term success and fit." />
            <Feature icon={<HeartHandshake />} title="Partnership Model" desc="We work as an extension of your internal team." />
            <Feature icon={<Briefcase />} title="Consulting & RPO" desc="From advisory to full-cycle recruitment operations." />
            <Feature icon={<Globe />} title="Global Talent Access" desc="Diverse talent pools across multiple geographies." />
          </motion.div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="py-24 px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 text-center"
        >
          <Stat number="15+" label="Countries Served" />
          <Stat number="500+" label="Successful Placements" />
          <Stat number="100+" label="Clients Worldwide" />
          <Stat number="10+" label="Industry Domains" />
        </motion.div>
      </section>

      {/* ================= PREMIUM GLASS CTA ================= */}
      <section className="relative py-28 px-6">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920&auto=format&fit=crop"
            alt="Modern office"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/80 to-white/90" />
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="bg-white/60 backdrop-blur-2xl border border-white/30 rounded-3xl p-10 md:p-16 shadow-2xl text-center">
            <motion.h3
              variants={fadeUp}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-900"
            >
              Ready to build your next high-performing team?
            </motion.h3>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-gray-700 mb-10 max-w-3xl mx-auto"
            >
              Whether you need strategic hiring, RPO, or consulting support, HireGenyx is
              ready to partner with you to deliver results that scale with your business.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row justify-center gap-5"
            >
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-10 py-4 rounded-xl shadow-lg transition-all"
              >
                Contact Us <ArrowRight size={18} />
              </a>
              <a
                href="/services"
                className="inline-flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-800 hover:bg-gray-100 font-semibold px-10 py-4 rounded-xl transition-all"
              >
                Explore Services
              </a>
            </motion.div>
          </div>
        </motion.div>
      </section>

    </main>
  );
}

/* ================= COMPONENTS ================= */

function Feature({ icon, title, desc }) {
  return (
    <motion.div
      variants={fadeUp}
      className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all"
    >
      <div className="text-red-600 mb-4">{icon}</div>
      <h4 className="text-xl font-semibold mb-3">{title}</h4>
      <p className="text-gray-600">{desc}</p>
    </motion.div>
  );
}

function Stat({ number, label }) {
  return (
    <motion.div
      variants={fadeUp}
      className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm"
    >
      <div className="text-4xl font-extrabold text-red-600 mb-2">{number}</div>
      <div className="text-gray-700 font-medium">{label}</div>
    </motion.div>
  );
}
