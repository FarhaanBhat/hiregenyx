// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   Briefcase,
//   Users,
//   Globe,
//   ShieldCheck,
//   Zap,
//   HeartHandshake,
//   Target,
//   ArrowRight,
// } from "lucide-react";

// /* Animations */
// const fadeUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
// };

// const stagger = {
//   hidden: {},
//   visible: {
//     transition: { staggerChildren: 0.15 },
//   },
// };

// export default function Services() {
//   return (
//     <main className="bg-white text-gray-900 overflow-hidden">

//       {/* ================= HERO ================= */}
//       <section className="relative min-h-[70vh] flex items-center">
//         <motion.img
//           initial={{ scale: 1.1, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ duration: 1.2, ease: "easeOut" }}
//           src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920&auto=format&fit=crop"
//           alt="Professional services"
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />

//         <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
//           <motion.div
//             variants={stagger}
//             initial="hidden"
//             animate="visible"
//             className="max-w-3xl"
//           >
//             <motion.span
//               variants={fadeUp}
//               className="inline-block mb-4 px-4 py-1.5 rounded-full bg-red-600/10 text-red-500 font-semibold text-sm"
//             >
//               Our Services
//             </motion.span>

//             <motion.h1
//               variants={fadeUp}
//               className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
//             >
//               Talent & consulting solutions built for growth
//             </motion.h1>

//             <motion.p
//               variants={fadeUp}
//               className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl"
//             >
//               From strategic hiring to full-cycle recruitment operations, HireGenyx
//               delivers scalable solutions that help organizations build high-performing teams.
//             </motion.p>

//             <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
//               <a
//                 href="/contact"
//                 className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition-all"
//               >
//                 Talk to Us <ArrowRight size={18} />
//               </a>
//               <a
//                 href="#services-list"
//                 className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/30 hover:bg-white/20 font-semibold px-8 py-4 rounded-xl transition-all"
//               >
//                 Explore Services
//               </a>
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       {/* ================= SERVICES GRID ================= */}
//       <section id="services-list" className="py-24 px-6">
//         <div className="max-w-7xl mx-auto">
//           <motion.h2
//             variants={fadeUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-12 text-center"
//           >
//             What We <span className="text-red-600">Offer</span>
//           </motion.h2>

//           <motion.div
//             variants={stagger}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="grid md:grid-cols-3 gap-8"
//           >
//             {/* 1. Technology Consulting (FIRST & CLICKABLE) */}
//             <ServiceCard
//               to="/services/technology-consulting"
//               icon={<Target />}
//               title="Technology Consulting"
//               desc="Advisory and execution support to align your talent strategy with business goals."
//             />

//             <ServiceCard
//               link to="/services/proposal-development"
//               icon={<Briefcase />}
//               title="Proposal Development"
//               desc="End-to-end proposal and bid management support for winning new business."
//             />

//             <ServiceCard
//               to="/services/permanent-staffing"
//               icon={<Users />}
//               title="Permanent Staffing"
//               desc="Hire full-time professionals across technology and business domains."
//             />

//             <ServiceCard
//               to="/services/global-recruitment"
//               icon={<Globe />}
//               title="Global Recruitment"
//               desc="Access to diverse and qualified talent pools across geographies."
//             />

//             <ServiceCard
//               to="/services/staff-augmentation"
//               icon={<HeartHandshake />}
//               title="Staff Augmentation"
//               desc="Flexible staffing models to scale your teams quickly and efficiently."
//             />

//             <ServiceCard
//               to="/services/rpo"
//               icon={<ShieldCheck />}
//               title="Recruitment Process Outsourcing (RPO)"
//               desc="Full-cycle recruitment operations managed by our expert teams."
//             />
//           </motion.div>
//         </div>
//       </section>

//       {/* ================= OUR PROCESS ================= */}
//       <section className="py-24 px-6 bg-gray-50">
//         <div className="max-w-5xl mx-auto text-center">
//           <motion.h2
//             variants={fadeUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8"
//           >
//             How We Deliver
//           </motion.h2>

//           <motion.p
//             variants={fadeUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             transition={{ delay: 0.1 }}
//             className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-16"
//           >
//             Our delivery model is built on clarity, speed, and quality—ensuring consistent
//             results across every engagement.
//           </motion.p>

//           <motion.div
//             variants={stagger}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="grid md:grid-cols-3 gap-10"
//           >
//             <ProcessStep
//               step="01"
//               title="Understand"
//               desc="We analyze your business goals, hiring needs, and success metrics."
//             />
//             <ProcessStep
//               step="02"
//               title="Execute"
//               desc="Our teams deliver through structured processes and strong talent pipelines."
//             />
//             <ProcessStep
//               step="03"
//               title="Optimize"
//               desc="We continuously refine and improve outcomes through feedback and data."
//             />
//           </motion.div>
//         </div>
//       </section>

//     </main>
//   );
// }

// /* ================= COMPONENTS ================= */

// function ServiceCard({ to, icon, title, desc }) {
//   return (
//     <motion.div variants={fadeUp}>
//       <Link
//         to={to}
//         className="block h-full bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all group"
//       >
//         <div className="text-red-600 mb-4">{icon}</div>
//         <h4 className="text-xl font-semibold mb-3 group-hover:text-red-600 transition-colors">
//           {title}
//         </h4>
//         <p className="text-gray-600 mb-4">{desc}</p>
//         <span className="inline-flex items-center gap-2 text-red-600 font-semibold">
//           Learn more <ArrowRight size={16} />
//         </span>
//       </Link>
//     </motion.div>
//   );
// }

// function ProcessStep({ step, title, desc }) {
//   return (
//     <motion.div
//       variants={fadeUp}
//       className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm"
//     >
//       <div className="text-4xl font-extrabold text-red-600 mb-4">{step}</div>
//       <h4 className="text-xl font-semibold mb-3">{title}</h4>
//       <p className="text-gray-600">{desc}</p>
//     </motion.div>
//   );
// }



// import { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { Link } from 'react-router-dom';
// import {
//   Briefcase,
//   Users,
//   Globe,
//   ShieldCheck,
//   Zap,
//   HeartHandshake,
//   Target,
//   ArrowRight,
// } from 'lucide-react';

// // Animation variants (same as your original)
// const fadeUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
// };

// const stagger = {
//   hidden: {},
//   visible: {
//     transition: { staggerChildren: 0.15 },
//   },
// };

// // Icon mapping for dynamic services
// const iconMap = {
//   "Technology Consulting": <Target className="w-10 h-10 text-red-600" />,
//   "Proposal Development": <Briefcase className="w-10 h-10 text-red-600" />,
//   "Permanent Staffing": <Users className="w-10 h-10 text-red-600" />,
//   "Global Recruitment": <Globe className="w-10 h-10 text-red-600" />,
//   "Staff Augmentation": <HeartHandshake className="w-10 h-10 text-red-600" />,
//   "RPO": <ShieldCheck className="w-10 h-10 text-red-600" />,
//   "Recruitment Process Outsourcing": <Zap className="w-10 h-10 text-red-600" />,
//   // Add more titles as needed
// };

// export default function Services() {
//   const [services, setServices] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchServices = async () => {
//       try {
//         const response = await fetch('http://127.0.0.1:8000/api/services');
//         if (!response.ok) {
//           throw new Error(`API error: ${response.status}`);
//         }
//         const data = await response.json();
//         setServices(data);
//       } catch (err) {
//         setError(err.message);
//         console.error("Fetch error:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchServices();
//   }, []);

//   // Loading UI
//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-600"></div>
//       </div>
//     );
//   }

//   // Error UI
//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center px-6">
//           <h2 className="text-2xl font-bold text-red-600 mb-4">Failed to load services</h2>
//           <p className="text-gray-700 mb-6">{error}</p>
//           <button
//             onClick={() => window.location.reload()}
//             className="px-8 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <main className="bg-white text-gray-900 overflow-hidden">

//       {/* ================= HERO ================= */}
//       <section className="relative min-h-[70vh] flex items-center">
//         <motion.img
//           initial={{ scale: 1.1, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ duration: 1.2, ease: "easeOut" }}
//           src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920&auto=format&fit=crop"
//           alt="Professional services"
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />

//         <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
//           <motion.div
//             variants={stagger}
//             initial="hidden"
//             animate="visible"
//             className="max-w-3xl"
//           >
//             <motion.span
//               variants={fadeUp}
//               className="inline-block mb-4 px-4 py-1.5 rounded-full bg-red-600/10 text-red-500 font-semibold text-sm"
//             >
//               Our Services
//             </motion.span>

//             <motion.h1
//               variants={fadeUp}
//               className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
//             >
//               Talent & consulting solutions built for growth
//             </motion.h1>

//             <motion.p
//               variants={fadeUp}
//               className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl"
//             >
//               From strategic hiring to full-cycle recruitment operations, HireGenyx
//               delivers scalable solutions that help organizations build high-performing teams.
//             </motion.p>

//             <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
//               <Link
//                 to="/contact"
//                 className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition-all"
//               >
//                 Talk to Us <ArrowRight size={18} />
//               </Link>
//               <a
//                 href="#services-list"
//                 className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/30 hover:bg-white/20 font-semibold px-8 py-4 rounded-xl transition-all"
//               >
//                 Explore Services
//               </a>
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       {/* ================= SERVICES GRID ================= */}
//       <section id="services-list" className="py-24 px-6">
//         <div className="max-w-7xl mx-auto">
//           <motion.h2
//             variants={fadeUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-12 text-center"
//           >
//             What We <span className="text-red-600">Offer</span>
//           </motion.h2>

//           {services.length === 0 ? (
//             <div className="text-center text-gray-600 text-xl py-20">
//               No services available at the moment.
//             </div>
//           ) : (
//             <motion.div
//               variants={stagger}
//               initial="hidden"
//               whileInView="visible"
//               viewport={{ once: true }}
//               className="grid md:grid-cols-3 gap-8"
//             >
//               {services.map((service) => (
//                 <ServiceCard
//                   key={service.id}
//                   to={`/services/${service.title.toLowerCase().replace(/\s+/g, '-')}`}
//                   icon={iconMap[service.title] || <Briefcase className="w-10 h-10 text-red-600" />}
//                   title={service.title}
//                   desc={service.description}
//                 />
//               ))}
//             </motion.div>
//           )}
//         </div>
//       </section>

//       {/* ================= OUR PROCESS ================= */}
//       <section className="py-24 px-6 bg-gray-50">
//         <div className="max-w-5xl mx-auto text-center">
//           <motion.h2
//             variants={fadeUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8"
//           >
//             How We Deliver
//           </motion.h2>

//           <motion.p
//             variants={fadeUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             transition={{ delay: 0.1 }}
//             className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-16"
//           >
//             Our delivery model is built on clarity, speed, and quality—ensuring consistent
//             results across every engagement.
//           </motion.p>

//           <motion.div
//             variants={stagger}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="grid md:grid-cols-3 gap-10"
//           >
//             <ProcessStep
//               step="01"
//               title="Understand"
//               desc="We analyze your business goals, hiring needs, and success metrics."
//             />
//             <ProcessStep
//               step="02"
//               title="Execute"
//               desc="Our teams deliver through structured processes and strong talent pipelines."
//             />
//             <ProcessStep
//               step="03"
//               title="Optimize"
//               desc="We continuously refine and improve outcomes through feedback and data."
//             />
//           </motion.div>
//         </div>
//       </section>

//     </main>
//   );
// }

// /* ================= COMPONENTS ================= */

// function ServiceCard({ to, icon, title, desc }) {
//   return (
//     <motion.div variants={fadeUp}>
//       <Link
//         to={to}
//         className="block h-full bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all group"
//       >
//         <div className="text-red-600 mb-4">{icon}</div>
//         <h4 className="text-xl font-semibold mb-3 group-hover:text-red-600 transition-colors">
//           {title}
//         </h4>
//         <p className="text-gray-600 mb-4">{desc}</p>
//         <span className="inline-flex items-center gap-2 text-red-600 font-semibold">
//           Learn more <ArrowRight size={16} />
//         </span>
//       </Link>
//     </motion.div>
//   );
// }

// function ProcessStep({ step, title, desc }) {
//   return (
//     <motion.div
//       variants={fadeUp}
//       className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm"
//     >
//       <div className="text-4xl font-extrabold text-red-600 mb-4">{step}</div>
//       <h4 className="text-xl font-semibold mb-3">{title}</h4>
//       <p className="text-gray-600">{desc}</p>
//     </motion.div>
//   );
// }


// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   Briefcase,
//   Users,
//   Globe,
//   ShieldCheck,
//   Zap,
//   HeartHandshake,
//   Target,
//   ArrowRight,
// } from "lucide-react";

// // Animation variants
// const fadeUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
// };

// const stagger = {
//   hidden: {},
//   visible: {
//     transition: { staggerChildren: 0.15 },
//   },
// };

// // Icon mapping
// const iconMap = {
//   "Technology Consulting": <Target className="w-10 h-10 text-red-600" />,
//   "Proposal Development": <Briefcase className="w-10 h-10 text-red-600" />,
//   "Permanent Staffing": <Users className="w-10 h-10 text-red-600" />,
//   "Global Recruitment": <Globe className="w-10 h-10 text-red-600" />,
//   "Staff Augmentation": <HeartHandshake className="w-10 h-10 text-red-600" />,
//   "RPO": <ShieldCheck className="w-10 h-10 text-red-600" />,
//   "Recruitment Process Outsourcing": <Zap className="w-10 h-10 text-red-600" />,
// };

// export default function Services() {
//   const [services, setServices] = useState([]); // ALWAYS array
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchServices = async () => {
//       try {
//         const response = await fetch("http://127.0.0.1:8000/api/services");

//         if (!response.ok) {
//           throw new Error(`API error: ${response.status}`);
//         }

//         const data = await response.json();

//         console.log("API Response:", data); // 👈 check in console

//         // ✅ Laravel usually returns { data: [...] }
//         const servicesArray = Array.isArray(data)
//           ? data
//           : Array.isArray(data.data)
//           ? data.data
//           : [];

//         setServices(servicesArray);
//       } catch (err) {
//         console.error("Fetch error:", err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchServices();
//   }, []);

//   // Loading UI
//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-600"></div>
//       </div>
//     );
//   }

//   // Error UI
//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center px-6">
//           <h2 className="text-2xl font-bold text-red-600 mb-4">
//             Failed to load services
//           </h2>
//           <p className="text-gray-700 mb-6">{error}</p>
//           <button
//             onClick={() => window.location.reload()}
//             className="px-8 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <main className="bg-white text-gray-900 overflow-hidden">
//       {/* ================= HERO ================= */}
//       <section className="relative min-h-[70vh] flex items-center">
//         <motion.img
//           initial={{ scale: 1.1, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ duration: 1.2, ease: "easeOut" }}
//           src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920&auto=format&fit=crop"
//           alt="Professional services"
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />

//         <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
//           <motion.div
//             variants={stagger}
//             initial="hidden"
//             animate="visible"
//             className="max-w-3xl"
//           >
//             <motion.span
//               variants={fadeUp}
//               className="inline-block mb-4 px-4 py-1.5 rounded-full bg-red-600/10 text-red-500 font-semibold text-sm"
//             >
//               Our Services
//             </motion.span>

//             <motion.h1
//               variants={fadeUp}
//               className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
//             >
//               Talent & consulting solutions built for growth
//             </motion.h1>

//             <motion.p
//               variants={fadeUp}
//               className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl"
//             >
//               From strategic hiring to full-cycle recruitment operations, HireGenyx
//               delivers scalable solutions that help organizations build high-performing teams.
//             </motion.p>

//             <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
//               <Link
//                 to="/contact"
//                 className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition-all"
//               >
//                 Talk to Us <ArrowRight size={18} />
//               </Link>
//               <a
//                 href="#services-list"
//                 className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/30 hover:bg-white/20 font-semibold px-8 py-4 rounded-xl transition-all"
//               >
//                 Explore Services
//               </a>
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       {/* ================= SERVICES GRID ================= */}
//       <section id="services-list" className="py-24 px-6">
//         <div className="max-w-7xl mx-auto">
//           <motion.h2
//             variants={fadeUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-12 text-center"
//           >
//             What We <span className="text-red-600">Offer</span>
//           </motion.h2>

//           {services.length === 0 ? (
//             <div className="text-center text-gray-600 text-xl py-20">
//               No services available at the moment.
//             </div>
//           ) : (
//             <motion.div
//               variants={stagger}
//               initial="hidden"
//               whileInView="visible"
//               viewport={{ once: true }}
//               className="grid md:grid-cols-3 gap-8"
//             >
//               {services.map((service) => (
//                 <ServiceCard
//                   key={service.id}
//                   to={`/services/${service.title
//                     .toLowerCase()
//                     .replace(/\s+/g, "-")}`}
//                   icon={
//                     iconMap[service.title] || (
//                       <Briefcase className="w-10 h-10 text-red-600" />
//                     )
//                   }
//                   title={service.title}
//                   desc={service.description}
//                 />
//               ))}
//             </motion.div>
//           )}
//         </div>
//       </section>
//     </main>
//   );
// }

// /* ================= COMPONENTS ================= */

// function ServiceCard({ to, icon, title, desc }) {
//   return (
//     <motion.div variants={fadeUp}>
//       <Link
//         to={to}
//         className="block h-full bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all group"
//       >
//         <div className="text-red-600 mb-4">{icon}</div>
//         <h4 className="text-xl font-semibold mb-3 group-hover:text-red-600 transition-colors">
//           {title}
//         </h4>
//         <p className="text-gray-600 mb-4">{desc}</p>
//         <span className="inline-flex items-center gap-2 text-red-600 font-semibold">
//           Learn more <ArrowRight size={16} />
//         </span>
//       </Link>
//     </motion.div>
//   );
// }




// import { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { Link } from 'react-router-dom';
// import {
//   Briefcase,
//   Users,
//   Globe,
//   ShieldCheck,
//   Zap,
//   HeartHandshake,
//   Target,
//   ArrowRight,
// } from 'lucide-react';

// // Animation variants (same as your original)
// const fadeUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
// };

// const stagger = {
//   hidden: {},
//   visible: {
//     transition: { staggerChildren: 0.15 },
//   },
// };

// // Icon mapping for dynamic services
// const iconMap = {
//   "Technology Consulting": <Target className="w-10 h-10 text-red-600" />,
//   "Proposal Development": <Briefcase className="w-10 h-10 text-red-600" />,
//   "Permanent Staffing": <Users className="w-10 h-10 text-red-600" />,
//   "Global Recruitment": <Globe className="w-10 h-10 text-red-600" />,
//   "Staff Augmentation": <HeartHandshake className="w-10 h-10 text-red-600" />,
//   "RPO": <ShieldCheck className="w-10 h-10 text-red-600" />,
//   "Recruitment Process Outsourcing": <Zap className="w-10 h-10 text-red-600" />,
// };

// export default function Services() {
//   const [services, setServices] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchServices = async () => {
//       try {
//         const response = await fetch('http://127.0.0.1:8000/api/services');
//         if (!response.ok) {
//           throw new Error(`API error: ${response.status} - ${response.statusText}`);
//         }

//         const data = await response.json();

//         // FIX: Handle wrapped response {status, message, data}
//         let serviceList = Array.isArray(data) ? data : (data.data || []);

//         // Optional: sort or filter if needed
//         serviceList = serviceList.filter(s => s.active !== false);

//         setServices(serviceList);
//       } catch (err) {
//         setError(err.message);
//         console.error('Fetch error:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchServices();
//   }, []);

//   // Loading
//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-600"></div>
//       </div>
//     );
//   }

//   // Error
//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center px-6 max-w-md">
//           <h2 className="text-2xl font-bold text-red-600 mb-4">Failed to load services</h2>
//           <p className="text-gray-700 mb-6">{error}</p>
//           <button
//             onClick={() => window.location.reload()}
//             className="px-8 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // Empty
//   if (services.length === 0) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <h2 className="text-2xl font-bold text-gray-600 mb-4">No Services Available</h2>
//           <p className="text-gray-500 mb-6">Please check back later.</p>
//           <Link
//             to="/contact"
//             className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-800"
//           >
//             Contact Us <ArrowRight size={16} />
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <main className="bg-white text-gray-900 overflow-hidden">

//       {/* Hero */}
//       <section className="relative min-h-[70vh] flex items-center">
//         <motion.img
//           initial={{ scale: 1.1, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ duration: 1.2, ease: "easeOut" }}
//           src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920&auto=format&fit=crop"
//           alt="Professional services"
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />

//         <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
//           <motion.div
//             variants={stagger}
//             initial="hidden"
//             animate="visible"
//             className="max-w-3xl"
//           >
//             <motion.span
//               variants={fadeUp}
//               className="inline-block mb-4 px-4 py-1.5 rounded-full bg-red-600/10 text-red-500 font-semibold text-sm"
//             >
//               Our Services
//             </motion.span>

//             <motion.h1
//               variants={fadeUp}
//               className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
//             >
//               Talent & consulting solutions built for growth
//             </motion.h1>

//             <motion.p
//               variants={fadeUp}
//               className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl"
//             >
//               From strategic hiring to full-cycle recruitment operations, HireGenyx
//               delivers scalable solutions that help organizations build high-performing teams.
//             </motion.p>

//             <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
//               <Link
//                 to="/contact"
//                 className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition-all"
//               >
//                 Talk to Us <ArrowRight size={18} />
//               </Link>
//               <a
//                 href="#services-list"
//                 className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/30 hover:bg-white/20 font-semibold px-8 py-4 rounded-xl transition-all"
//               >
//                 Explore Services
//               </a>
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Services Grid */}
//       <section id="services-list" className="py-24 px-6">
//         <div className="max-w-7xl mx-auto">
//           <motion.h2
//             variants={fadeUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-12 text-center"
//           >
//             What We <span className="text-red-600">Offer</span>
//           </motion.h2>

//           <motion.div
//             variants={stagger}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="grid md:grid-cols-3 gap-8"
//           >
//             {services.map((service) => (
//               <ServiceCard
//                 key={service.id || service.slug}
//                 to={`/services/${service.slug}`}
//                 icon={iconMap[service.title] || <Briefcase className="w-10 h-10 text-red-600" />}
//                 title={service.title}
//                 desc={service.description?.substring(0, 120) + '...' || 'Service description'}
//               />
//             ))}
//           </motion.div>
//         </div>
//       </section>

//       {/* Process Section */}
//       <section className="py-24 px-6 bg-gray-50">
//         <div className="max-w-5xl mx-auto text-center">
//           <motion.h2
//             variants={fadeUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8"
//           >
//             How We Deliver
//           </motion.h2>

//           <motion.p
//             variants={fadeUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             transition={{ delay: 0.1 }}
//             className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-16"
//           >
//             Our delivery model is built on clarity, speed, and quality—ensuring consistent
//             results across every engagement.
//           </motion.p>

//           <motion.div
//             variants={stagger}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="grid md:grid-cols-3 gap-10"
//           >
//             <ProcessStep
//               step="01"
//               title="Understand"
//               desc="We analyze your business goals, hiring needs, and success metrics."
//             />
//             <ProcessStep
//               step="02"
//               title="Execute"
//               desc="Our teams deliver through structured processes and strong talent pipelines."
//             />
//             <ProcessStep
//               step="03"
//               title="Optimize"
//               desc="We continuously refine and improve outcomes through feedback and data."
//             />
//           </motion.div>
//         </div>
//       </section>

//     </main>
//   );
// }

// /* ================= COMPONENTS ================= */

// function ServiceCard({ to, icon, title, desc }) {
//   return (
//     <motion.div variants={fadeUp}>
//       <Link
//         to={to}
//         className="block h-full bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all group"
//       >
//         <div className="text-red-600 mb-4">{icon}</div>
//         <h4 className="text-xl font-semibold mb-3 group-hover:text-red-600 transition-colors">
//           {title}
//         </h4>
//         <p className="text-gray-600 mb-4">{desc}</p>
//         <span className="inline-flex items-center gap-2 text-red-600 font-semibold">
//           Learn more <ArrowRight size={16} />
//         </span>
//       </Link>
//     </motion.div>
//   );
// }

// function ProcessStep({ step, title, desc }) {
//   return (
//     <motion.div
//       variants={fadeUp}
//       className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm"
//     >
//       <div className="text-4xl font-extrabold text-red-600 mb-4">{step}</div>
//       <h4 className="text-xl font-semibold mb-3">{title}</h4>
//       <p className="text-gray-600">{desc}</p>
//     </motion.div>
//   );
// }


import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Users,
  Globe,
  ShieldCheck,
  Zap,
  HeartHandshake,
  Target,
  ArrowRight,
} from 'lucide-react';

// Animation variants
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

// Icon mapping (matches your backend titles)
const iconMap = {
  "Technology Consulting": <Target className="w-10 h-10 text-red-600" />,
  "Proposal Development": <Briefcase className="w-10 h-10 text-red-600" />,
  "Permanent Staffing": <Users className="w-10 h-10 text-red-600" />,
  "Global Recruitment": <Globe className="w-10 h-10 text-red-600" />,
  "Staff Augmentation": <HeartHandshake className="w-10 h-10 text-red-600" />,
  "RPO": <ShieldCheck className="w-10 h-10 text-red-600" />,
  "Recruitment Process Outsourcing": <Zap className="w-10 h-10 text-red-600" />,
  // Add more if needed
};

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch('http://127.0.0.1:8000/api/services');
        if (!res.ok) {
          throw new Error(`API error: ${res.status} - ${res.statusText}`);
        }

        const data = await res.json();

        // Handle both plain array and wrapped {status, data}
        let serviceList = Array.isArray(data) ? data : (data.data || []);

        // Filter active only (safety)
        serviceList = serviceList.filter(s => s.active !== false);

        setServices(serviceList);
      } catch (err) {
        setError(err.message);
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // Loading state with skeleton
  if (loading) {
    return (
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="h-8 w-48 bg-gray-300 rounded animate-pulse mx-auto mb-4"></div>
            <div className="h-12 w-96 bg-gray-300 rounded animate-pulse mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-2xl p-8 h-80 animate-pulse">
                <div className="w-16 h-16 bg-gray-200 rounded-full mb-6"></div>
                <div className="h-8 bg-gray-200 rounded mb-4"></div>
                <div className="h-20 bg-gray-200 rounded mb-6"></div>
                <div className="h-6 w-32 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-red-600 mb-6">Failed to load services</h2>
          <p className="text-gray-700 mb-8 max-w-md mx-auto">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-8 py-4 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all shadow-lg"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  // No services
  if (services.length === 0) {
    return (
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">No Services Available</h2>
          <p className="text-gray-600 mb-10 max-w-md mx-auto">
            We're constantly expanding our offerings. Please check back soon.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg transition-all"
          >
            Contact Us <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    );
  }

  // Main content
  return (
    <main className="bg-white text-gray-900 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920&auto=format&fit=crop"
          alt="Professional team"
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
              Talent & consulting solutions built for growth
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl"
            >
              From strategic hiring to full-cycle recruitment operations, HireGenyx
              delivers scalable solutions that help organizations build high-performing teams.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition-all"
              >
                Talk to Us <ArrowRight size={18} />
              </Link>
              <a
                href="#services-list"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/30 hover:bg-white/20 font-semibold px-8 py-4 rounded-xl transition-all"
              >
                Explore Services
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services-list" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-12 text-center text-gray-900"
          >
            What We <span className="text-red-600">Offer</span>
          </motion.h2>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
          >
            {services.map((service) => (
              <ServiceCard
                key={service.id || service.slug}
                to={`/services/${service.slug}`}
                icon={iconMap[service.title] || <Briefcase className="w-10 h-10 text-red-600" />}
                title={service.title}
                desc={service.short_description || service.description?.substring(0, 120) + '...' || 'Professional service description'}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 text-gray-900"
          >
            How We Deliver
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-16 max-w-3xl mx-auto"
          >
            Our delivery model is built on clarity, speed, and quality—ensuring consistent results across every engagement.
          </motion.p>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-10"
          >
            <ProcessStep step="01" title="Understand" desc="We analyze your business goals, hiring needs, and success metrics." />
            <ProcessStep step="02" title="Execute" desc="Our teams deliver through structured processes and strong talent pipelines." />
            <ProcessStep step="03" title="Optimize" desc="We continuously refine and improve outcomes through feedback and data." />
          </motion.div>
        </div>
      </section>
    </main>
  );
}

/* ================= COMPONENTS ================= */

function ServiceCard({ to, icon, title, desc }) {
  return (
    <motion.div variants={fadeUp} className="h-full w-full">
      <Link
        to={to}
        aria-label={title}
        className="group h-full w-full bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 hover:shadow-xl hover:-translate-y-1 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white flex flex-col justify-between min-h-[22rem]"
      >
        <div>
          <div className="text-red-600 mb-6">{icon}</div>
          <h4 className="text-xl font-semibold mb-4 group-hover:text-red-600 transition-colors">
            {title}
          </h4>
          <p className="text-gray-600 mb-6 line-clamp-3">{desc}</p>
        </div>
        <span className="inline-flex items-center gap-2 text-red-600 font-semibold group-hover:gap-3 transition-all">
          Learn more <ArrowRight size={16} />
        </span>
      </Link>
    </motion.div>
  );
}

function ProcessStep({ step, title, desc }) {
  return (
    <motion.div
      variants={fadeUp}
      className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="text-5xl font-extrabold text-red-600/20 mb-4">{step}</div>
      <h4 className="text-xl font-bold mb-4 text-gray-900">{title}</h4>
      <p className="text-gray-600">{desc}</p>
    </motion.div>
  );
}