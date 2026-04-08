import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Users,
  Zap,
  Globe,
  HeartHandshake,
  Target,
  ShieldCheck,
  Code2,
  FileText,
  Briefcase,
  Search,
} from 'lucide-react';

// Icon mapping for services (based on title)
const iconMap = {
  "Technology Consulting": Code2,
  "Proposal Development": FileText,
  "Permanent Staffing": Users,
  "Global Recruitment": Globe,
  "Staff Augmentation": Briefcase,
  "Recruitment Process Outsourcing": Search,
  "RPO": Search,
};

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await fetch(`/api/services/${slug}`);
        if (!res.ok) throw new Error('Service not found or inactive');
        const data = await res.json();
        setService(data.data ?? data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 to-black">
        <div className="flex flex-col items-center gap-6">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-600"></div>
          <p className="text-gray-400 text-lg">Loading service details...</p>
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-950 to-black text-white px-6">
        <h1 className="text-6xl md:text-8xl font-bold text-red-500 mb-6">404</h1>
        <p className="text-2xl md:text-3xl font-semibold mb-4">Service Not Found</p>
        <p className="text-gray-400 text-lg md:text-xl mb-10 text-center max-w-2xl">
          {error || "The service you're looking for doesn't exist, is inactive, or has been removed."}
        </p>
        <div className="flex flex-col sm:flex-row gap-6">
          <Link
            to="/"
            className="px-10 py-5 bg-white/10 backdrop-blur-lg border border-white/20 hover:border-red-500 text-white font-bold rounded-xl transition-all hover:scale-105"
          >
            Back to Home
          </Link>
          <Link
            to="/services"
            className="px-10 py-5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all hover:scale-105"
          >
            View All Services
          </Link>
        </div>
      </div>
    );
  }

  const Icon = iconMap[service.title] || Briefcase;
  const serviceShort = service.short_description || service.description?.replace(/<[^>]+>/g, '').slice(0, 180);

  return (
    <main className="bg-white text-gray-900 overflow-hidden">
      <section className="relative min-h-[70vh] flex items-center">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          src={service.banner_image_url ?? service.image_url ?? "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1920&auto=format&fit=crop"}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
          <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-3xl">
            <motion.span variants={fadeInUp} className="inline-block mb-4 px-4 py-1.5 rounded-full bg-red-600/10 text-red-500 font-semibold text-sm">
              Our Services
            </motion.span>
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              {service.title}
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl">
              {serviceShort}
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition-all"
              >
                Talk to an Expert <ArrowRight size={18} />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/30 hover:bg-white/20 font-semibold px-8 py-4 rounded-xl transition-all"
              >
                Back to Services
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center"
        >
          <motion.div variants={fadeInUp}>
            <span className="text-red-600 text-sm font-semibold tracking-widest uppercase">Overview</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-8">
              {service.title}
            </h2>
            <div className="prose prose-lg text-gray-700 max-w-none" dangerouslySetInnerHTML={{ __html: service.description || service.short_description || 'Learn how this service helps your business grow with targeted solutions.' }} />
          </motion.div>

          <motion.div variants={fadeInUp} className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img
              src={service.image_url || service.banner_image_url || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop'}
              alt={service.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </motion.div>
      </section>

      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-12 text-center"
          >
            What We <span className="text-red-600">Deliver</span>
          </motion.h2>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-8">
            <Feature icon={<Target />} title="Technology Strategy" desc="Clear roadmaps aligned with your business objectives and growth plans." />
            <Feature icon={<Zap />} title="Digital Transformation" desc="Modernization of platforms, processes, and customer experiences." />
            <Feature icon={<ShieldCheck />} title="Architecture & Security" desc="Scalable, secure, and resilient system design and governance." />
            <Feature icon={<Users />} title="Team Enablement" desc="Process, tooling, and skills to help your teams deliver better outcomes." />
            <Feature icon={<Globe />} title="Scalable Platforms" desc="Cloud-ready and future-proof solutions built for growth." />
            <Feature icon={<Briefcase />} title="Execution Support" desc="From planning to delivery, we stay with you through implementation." />
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8">
            Why Choose HireGenyx
          </motion.h2>
          <motion.p variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-12">
            We combine business understanding, technical depth, and practical delivery experience to help you achieve measurable results.
          </motion.p>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 gap-8 text-left">
            <Benefit text="Business-first approach focused on outcomes, not just technology." />
            <Benefit text="Experienced consultants across enterprise and growth-stage environments." />
            <Benefit text="Proven frameworks for faster and more reliable execution." />
            <Benefit text="Scalable engagement models tailored to your needs." />
          </motion.div>
        </div>
      </section>

      <section className="relative py-28 px-6">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920&auto=format&fit=crop" alt="Modern office" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/80 to-white/90" />
        </div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative max-w-5xl mx-auto">
          <div className="bg-white/60 backdrop-blur-2xl border border-white/30 rounded-3xl p-10 md:p-16 shadow-2xl text-center">
            <motion.h3 variants={fadeInUp} className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
              Let’s discuss your technology goals
            </motion.h3>
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-700 mb-10 max-w-3xl mx-auto">
              Talk to our consultants about how we can help you build, modernize, and scale your technology platforms with confidence.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row justify-center gap-5">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-10 py-4 rounded-xl shadow-lg transition-all">
                Contact Us <ArrowRight size={18} />
              </Link>
              <Link to="/services" className="inline-flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-800 hover:bg-gray-100 font-semibold px-10 py-4 rounded-xl transition-all">
                View All Services
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <motion.div variants={fadeInUp} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all">
      <div className="text-red-600 mb-4">{icon}</div>
      <h4 className="text-xl font-semibold mb-3">{title}</h4>
      <p className="text-gray-600">{desc}</p>
    </motion.div>
  );
}

function Benefit({ text }) {
  return (
    <motion.div variants={fadeInUp} className="flex items-start gap-3">
      <CheckCircle2 className="text-red-600 mt-1" size={22} />
      <p className="text-gray-700 text-lg">{text}</p>
    </motion.div>
  );
}

