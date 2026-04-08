import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Target,
  Zap,
  ShieldCheck,
  Users,
  Globe,
  ArrowRight,
  CheckCircle,
  Briefcase,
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

export default function TechnologyConsulting() {
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await fetch('/api/services/technology-consulting');
        if (!response.ok) throw new Error('Service not found');
        const data = await response.json();
        setService(data.data ?? data);
      } catch (error) {
        console.error('Error fetching service:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!service) return <div className="min-h-screen flex items-center justify-center">Service not found</div>;

  const heroImage = service.banner_image_url || service.image_url || "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1920&auto=format&fit=crop";
  const aboutImage = service.image_url || service.banner_image_url || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop";
  const heroText = service.short_description || service.description?.replace(/<[^>]+>/g, '').slice(0, 220) || "We deliver powerful technology consulting built around your business goals.";

  return (
    <main className="bg-white text-gray-900 overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative min-h-[70vh] flex items-center">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          src={heroImage}
          alt={service.title}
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
              Our Services
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
            >
              {service.title}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl"
            >
              {heroText}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition-all"
              >
                Talk to an Expert <ArrowRight size={18} />
              </a>
              <a
                href="/services"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/30 hover:bg-white/20 font-semibold px-8 py-4 rounded-xl transition-all"
              >
                Back to Services
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= OVERVIEW ================= */}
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
              Overview
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-8">
              {service.title}
            </h2>
            <div className="prose prose-lg text-gray-700 max-w-none" dangerouslySetInnerHTML={{ __html: service.description || service.short_description || "Our team creates service experiences that match your business goals." }} />
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="relative rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src={aboutImage}
              alt={service.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* ================= WHAT WE DELIVER ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-12 text-center"
          >
            What We <span className="text-red-600">Deliver</span>
          </motion.h2>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            <Feature
              icon={<Target />}
              title="Technology Strategy"
              desc="Clear roadmaps aligned with your business objectives and growth plans."
            />
            <Feature
              icon={<Zap />}
              title="Digital Transformation"
              desc="Modernization of platforms, processes, and customer experiences."
            />
            <Feature
              icon={<ShieldCheck />}
              title="Architecture & Security"
              desc="Scalable, secure, and resilient system design and governance."
            />
            <Feature
              icon={<Users />}
              title="Team Enablement"
              desc="Process, tooling, and skills to help your teams deliver better outcomes."
            />
            <Feature
              icon={<Globe />}
              title="Scalable Platforms"
              desc="Cloud-ready and future-proof solutions built for growth."
            />
            <Feature
              icon={<Briefcase />}
              title="Execution Support"
              desc="From planning to delivery, we stay with you through implementation."
            />
          </motion.div>
        </div>
      </section>

      {/* ================= WHY HIREGENYX ================= */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8"
          >
            Why Choose HireGenyx
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-12"
          >
            We combine business understanding, technical depth, and practical delivery
            experience to help you achieve measurable results.
          </motion.p>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8 text-left"
          >
            <Benefit text="Business-first approach focused on outcomes, not just technology." />
            <Benefit text="Experienced consultants across enterprise and growth-stage environments." />
            <Benefit text="Proven frameworks for faster and more reliable execution." />
            <Benefit text="Scalable engagement models tailored to your needs." />
          </motion.div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative py-28 px-6">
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
              Let’s discuss your technology goals
            </motion.h3>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-gray-700 mb-10 max-w-3xl mx-auto"
            >
              Talk to our consultants about how we can help you build, modernize, and
              scale your technology platforms with confidence.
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
                View All Services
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
    <div className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all">
      <div className="text-red-600 mb-4">{icon}</div>
      <h4 className="text-xl font-semibold mb-3">{title}</h4>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}

function Benefit({ text }) {
  return (
    <div className="flex items-start gap-3">
      <CheckCircle className="text-red-600 mt-1" size={22} />
      <p className="text-gray-700 text-lg">{text}</p>
    </div>
  );
}
