import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  FileText,
  Target,
  Users,
  ShieldCheck,
  ArrowRight,
  Zap,
  CheckCircle2,
  Briefcase,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function ProposalDevelopment() {
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await fetch('/api/services/proposal-development');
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

  const heroImage = service.banner_image_url || service.image_url || "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1920&auto=format&fit=crop";
  const aboutImage = service.image_url || service.banner_image_url || "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1600&auto=format&fit=crop";
  const heroText = service.short_description || "Professional proposal writing that wins deals.";

  return (
    <main className="bg-white text-gray-900 overflow-hidden">
      {/* HERO */}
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
          <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-3xl">
            <motion.span variants={fadeUp} className="inline-block mb-4 px-4 py-1.5 rounded-full bg-red-600/10 text-red-500 font-semibold text-sm">
              Our Services
            </motion.span>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              {service.title}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl">
              {heroText}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a href="/contact" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition-all">
                Talk to Us <ArrowRight size={18} />
              </a>
              <a href="/services" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/30 hover:bg-white/20 font-semibold px-8 py-4 rounded-xl transition-all">
                Back to Services
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-24 px-6">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div variants={fadeUp}>
            <span className="text-red-600 text-sm font-semibold tracking-widest uppercase">Overview</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-8">{service.title}</h2>
            <div className="prose prose-lg text-gray-700 max-w-none" dangerouslySetInnerHTML={{ __html: service.description || "Win more bids with compelling proposals." }} />
          </motion.div>
          <motion.div variants={fadeUp} className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img src={aboutImage} alt={service.title} className="w-full h-full object-cover" />
          </motion.div>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-12 text-center">
            What We <span className="text-red-600">Deliver</span>
          </motion.h2>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-8">
            <Feature icon={<FileText />} title="End-to-End Support" desc="From RFP analysis to final submission." />
            <Feature icon={<Target />} title="Compliance Focused" desc="Ensure every proposal meets requirements." />
            <Feature icon={<Users />} title="Expert Writers" desc="Industry specialists crafting winning narratives." />
            <Feature icon={<ShieldCheck />} title="Quality Assurance" desc="Multi-level review for perfection." />
            <Feature icon={<Zap />} title="Fast Turnaround" desc="Quick delivery without compromising quality." />
            <Feature icon={<Briefcase />} title="Custom Solutions" desc="Tailored to your business and industry." />
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-28 px-6">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1920&auto=format&fit=crop" alt="Proposals" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/80 to-white/90" />
        </div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative max-w-5xl mx-auto">
          <div className="bg-white/60 backdrop-blur-2xl border border-white/30 rounded-3xl p-10 md:p-16 shadow-2xl text-center">
            <motion.h3 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
              Ready to win more bids?
            </motion.h3>
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-gray-700 mb-10 max-w-3xl mx-auto">
              Let's create winning proposals that close deals.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row justify-center gap-5">
              <a href="/contact" className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-10 py-4 rounded-xl shadow-lg transition-all">
                Contact Us <ArrowRight size={18} />
              </a>
              <a href="/services" className="inline-flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-800 hover:bg-gray-100 font-semibold px-10 py-4 rounded-xl transition-all">
                View All Services
              </a>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <motion.div variants={fadeUp} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all">
      <div className="text-red-600 mb-4">{icon}</div>
      <h4 className="text-xl font-semibold mb-3">{title}</h4>
      <p className="text-gray-600">{desc}</p>
    </motion.div>
  );
}
