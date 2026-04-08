// // // src/components/sections/Services.jsx

// // import { motion } from 'framer-motion';
// // import {
// //   Code2,
// //   FileText,
// //   Users,
// //   Globe,
// //   Briefcase,
// //   Search,
// // } from 'lucide-react';

// // const services = [
// //   {
// //     icon: Code2,
// //     title: 'Technology Consulting',
// //     description:
// //       'Expert guidance on modernizing IT infrastructure, implementing cloud solutions, and adopting emerging technologies to drive business efficiency and innovation.',
// //   },
// //   {
// //     icon: FileText,
// //     title: 'Proposal Development',
// //     description:
// //       'End-to-end support in crafting compelling, compliant, and winning proposals — from strategy and content creation to graphics, reviews, and final submission.',
// //   },
// //   {
// //     icon: Users,
// //     title: 'Permanent Staffing',
// //     description:
// //       'Strategic placement of top-tier professionals in permanent roles, ensuring perfect cultural and skill alignment for long-term organizational success.',
// //   },
// //   {
// //     icon: Globe,
// //     title: 'Global Recruitment',
// //     description:
// //       'Access to a worldwide talent pool with rigorous screening and matching processes, enabling businesses to hire the best professionals regardless of location.',
// //   },
// //   {
// //     icon: Briefcase,
// //     title: 'Staff Augmentation',
// //     description:
// //       'Rapid deployment of skilled specialists on-demand — remote, on-site, or hybrid — to scale teams quickly without long-term hiring commitments.',
// //   },
// //   {
// //     icon: Search,
// //     title: 'Recruitment Process Outsourcing',
// //     description:
// //       'Complete management of your hiring pipeline — from sourcing and screening to onboarding — improving quality of hire while significantly reducing internal effort and cost.',
// //   },
// // ];

// // const container = {
// //   hidden: { opacity: 0 },
// //   show: {
// //     opacity: 1,
// //     transition: {
// //       staggerChildren: 0.1,
// //     },
// //   },
// // };

// // const item = {
// //   hidden: { opacity: 0, y: 30 },
// //   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
// // };

// // export default function Services() {
// //   return (
// //     <section className="py-16 md:py-24 bg-white text-gray-900">
// //       <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
// //         {/* Heading */}
// //         <div className="text-center mb-12 md:mb-16">
// //           <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
// //             Our <span className="text-red-600">Services</span>
// //           </h2>
// //           <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
// //             Comprehensive recruitment and consulting solutions designed to connect exceptional talent with forward-thinking organizations.
// //           </p>
// //         </div>

// //         {/* Services Grid */}
// //         <motion.div
// //           variants={container}
// //           initial="hidden"
// //           whileInView="show"
// //           viewport={{ once: true, amount: 0.15 }}
// //           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
// //         >
// //           {services.map((service, index) => (
// //             <motion.div
// //               key={service.title}
// //               variants={item}
// //               className="group relative bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-red-200 hover:shadow-xl hover:shadow-red-100/50 transition-all duration-300 flex flex-col h-full"
// //             >
// //               {/* Top accent line */}
// //               <div className="h-1.5 bg-gradient-to-r from-red-500 to-red-600 w-full" />

// //               <div className="p-7 md:p-9 flex flex-col flex-grow">
// //                 {/* Icon */}
// //                 <div className="mb-6">
// //                   <service.icon className="h-12 w-12 text-red-600 group-hover:text-red-700 transition-colors" strokeWidth={1.8} />
// //                 </div>

// //                 {/* Title */}
// //                 <h3 className="text-xl md:text-2xl font-semibold mb-3 text-gray-900 group-hover:text-red-700 transition-colors">
// //                   {service.title}
// //                 </h3>

// //                 {/* Description */}
// //                 <p className="text-gray-600 leading-relaxed mb-8 flex-grow">
// //                   {service.description}
// //                 </p>

// //                 {/* Read More link */}
// //                 <div className="mt-auto">
// //                   <a
// //                     href="#"
// //                     className="inline-flex items-center text-red-600 hover:text-red-700 font-medium transition-colors group/link"
// //                   >
// //                     Read More
// //                     <span className="ml-2 transform group-hover/link:translate-x-1 transition-transform duration-200">→</span>
// //                   </a>
// //                 </div>
// //               </div>
// //             </motion.div>
// //           ))}
// //         </motion.div>
// //       </div>
// //     </section>
// //   );
// // }

// // src/components/sections/Services.jsx

// // import { motion } from 'framer-motion';
// // import { useEffect, useState } from 'react';
// // import {
// //   Code2,
// //   FileText,
// //   Users,
// //   Globe,
// //   Briefcase,
// //   Search,
// //   ChevronLeft,
// //   ChevronRight,
// // } from 'lucide-react';

// // const services = [
// //   {
// //     icon: Code2,
// //     title: 'Technology Consulting',
// //     slug: '/services/technology-consulting',
// //     description:
// //       'Modernize IT, adopt cloud, and implement emerging technologies to improve efficiency, scalability, and security.',
// //   },
// //   {
// //     icon: FileText,
// //     title: 'Proposal Development',
// //     slug: '/services/proposal-development',
// //     description:
// //       'End-to-end support for compliant, compelling, and winning government and enterprise proposals.',
// //   },
// //   {
// //     icon: Users,
// //     title: 'Permanent Staffing',
// //     slug: '/services/permanent-staffing',
// //     description:
// //       'Strategic placement of top professionals ensuring long-term performance and cultural fit.',
// //   },
// //   {
// //     icon: Globe,
// //     title: 'Global Recruitment',
// //     slug: '/services/global-recruitment',
// //     description:
// //       'Access worldwide talent with rigorous screening and precision hiring processes.',
// //   },
// //   {
// //     icon: Briefcase,
// //     title: 'Staff Augmentation',
// //     slug: '/services/staff-augmentation',
// //     description:
// //       'Scale teams fast with skilled specialists — remote, on-site, or hybrid.',
// //   },
// //   {
// //     icon: Search,
// //     title: 'Recruitment Process Outsourcing',
// //     slug: '/services/rpo',
// //     description:
// //       'Full-cycle hiring management to improve quality, speed, and cost efficiency.',
// //   },
// // ];

// // // Duplicate list for smooth infinite loop
// // const loopServices = [...services, ...services, ...services];

// // export default function Services() {
// //   const CARD_WIDTH = 360; // card width + gap
// //   const [index, setIndex] = useState(services.length); // start from middle copy

// //   // Go Next / Prev (one by one)
// //   const next = () => setIndex((i) => i + 1);
// //   const prev = () => setIndex((i) => i - 1);

// //   // Infinite loop correction (no visible jump)
// //   useEffect(() => {
// //     if (index >= services.length * 2) {
// //       setIndex(services.length);
// //     }
// //     if (index <= services.length - 1) {
// //       setIndex(services.length * 2 - 1);
// //     }
// //   }, [index]);

// //   // Progress bar (0–100%)
// //   const progress = ((index % services.length) / services.length) * 100;

// //   return (
// //     <section className="relative py-20 md:py-28 overflow-hidden">
// //       {/* Animated Background */}
// //       <motion.div
// //         className="absolute inset-0 -z-10"
// //         animate={{
// //           backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
// //         }}
// //         transition={{
// //           duration: 14,
// //           repeat: Infinity,
// //           ease: 'linear',
// //         }}
// //         style={{
// //           background:
// //             'linear-gradient(120deg, #020617, #450a0a, #7f1d1d, #020617)',
// //           backgroundSize: '300% 300%',
// //         }}
// //       />
// //       <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.25),transparent_60%)]" />

// //       <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
// //         {/* Heading */}
// //         <div className="text-center mb-14">
// //           <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white">
// //             Services <span className="text-red-500">We Offer</span>
// //           </h2>
// //           <p className="mt-4 text-lg text-slate-300 max-w-3xl mx-auto">
// //             Enterprise consulting and recruitment solutions designed for performance, compliance, and scalable growth.
// //           </p>
// //         </div>

// //         {/* Progress Bar */}
// //         <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden mb-8">
// //           <motion.div
// //             className="h-full bg-gradient-to-r from-red-500 to-red-600"
// //             animate={{ width: `${progress}%` }}
// //             transition={{ duration: 0.4, ease: 'easeOut' }}
// //           />
// //         </div>

// //         {/* Slider */}
// //         <div className="relative">
// //           {/* Buttons */}
// //           <button
// //             onClick={prev}
// //             className="absolute left-2 md:-left-12 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/90 hover:bg-white shadow-lg transition"
// //             aria-label="Previous service"
// //           >
// //             <ChevronLeft className="w-5 h-5 text-red-700" />
// //           </button>

// //           <button
// //             onClick={next}
// //             className="absolute right-2 md:-right-12 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/90 hover:bg-white shadow-lg transition"
// //             aria-label="Next service"
// //           >
// //             <ChevronRight className="w-5 h-5 text-red-700" />
// //           </button>

// //           {/* Viewport */}
// //           <div className="overflow-hidden">
// //             <motion.div
// //               className="flex gap-6"
// //               animate={{ x: `-${index * CARD_WIDTH}px` }}
// //               transition={{ type: 'spring', stiffness: 120, damping: 22 }}
// //             >
// //               {loopServices.map((service, i) => (
// //                 <motion.article
// //                   key={i}
// //                   whileHover={{ y: -8 }}
// //                   className="min-w-[330px] max-w-[330px] bg-white/95 backdrop-blur-xl rounded-2xl border border-red-200/30 overflow-hidden hover:border-red-400 hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300 flex flex-col"
// //                 >
// //                   <div className="h-1.5 bg-gradient-to-r from-red-500 to-red-600 w-full" />

// //                   <div className="p-7 flex flex-col flex-grow">
// //                     <div className="mb-5">
// //                       <service.icon className="h-11 w-11 text-red-600" />
// //                     </div>

// //                     <h3 className="text-xl font-semibold mb-3 text-slate-900">
// //                       {service.title}
// //                     </h3>

// //                     <p className="text-slate-700 leading-relaxed mb-6 flex-grow">
// //                       {service.description}
// //                     </p>

// //                     <a
// //                       href={service.slug}
// //                       className="inline-flex items-center text-red-600 hover:text-red-700 font-semibold"
// //                     >
// //                       Learn More →
// //                     </a>
// //                   </div>
// //                 </motion.article>
// //               ))}
// //             </motion.div>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }


// // import { motion } from 'framer-motion';
// // import { useEffect, useState } from 'react';
// // import {
// //   Code2,
// //   FileText,
// //   Users,
// //   Globe,
// //   Briefcase,
// //   Search,
// //   ChevronLeft,
// //   ChevronRight,
// // } from 'lucide-react';

// // const services = [
// //   {
// //     icon: Code2,
// //     title: 'Technology Consulting',
// //     slug: '/services/technology-consulting',
// //     description:
// //       'Modernize IT, adopt cloud, and implement emerging technologies to improve efficiency, scalability, and security.',
// //   },
// //   {
// //     icon: FileText,
// //     title: 'Proposal Development',
// //     slug: '/services/proposal-development',
// //     description:
// //       'End-to-end support for compliant, compelling, and winning government and enterprise proposals.',
// //   },
// //   {
// //     icon: Users,
// //     title: 'Permanent Staffing',
// //     slug: '/services/permanent-staffing',
// //     description:
// //       'Strategic placement of top professionals ensuring long-term performance and cultural fit.',
// //   },
// //   {
// //     icon: Globe,
// //     title: 'Global Recruitment',
// //     slug: '/services/global-recruitment',
// //     description:
// //       'Access worldwide talent with rigorous screening and precision hiring processes.',
// //   },
// //   {
// //     icon: Briefcase,
// //     title: 'Staff Augmentation',
// //     slug: '/services/staff-augmentation',
// //     description:
// //       'Scale teams fast with skilled specialists — remote, on-site, or hybrid.',
// //   },
// //   {
// //     icon: Search,
// //     title: 'Recruitment Process Outsourcing',
// //     slug: '/services/rpo',
// //     description:
// //       'Full-cycle hiring management to improve quality, speed, and cost efficiency.',
// //   },
// // ];

// // // Duplicate list for smooth infinite loop
// // const loopServices = [...services, ...services, ...services];

// // export default function Services() {
// //   const CARD_WIDTH = 320; // smaller cards now
// //   const [index, setIndex] = useState(services.length); // start from middle copy

// //   const next = () => setIndex((i) => i + 1);
// //   const prev = () => setIndex((i) => i - 1);

// //   // Infinite loop correction
// //   useEffect(() => {
// //     if (index >= services.length * 2) {
// //       setIndex(services.length);
// //     }
// //     if (index <= services.length - 1) {
// //       setIndex(services.length * 2 - 1);
// //     }
// //   }, [index]);

// //   const progress = ((index % services.length) / services.length) * 100;

// //   return (
// //     <section className="relative py-20 md:py-28 overflow-hidden">
// //       {/* Animated Background */}
// //       <motion.div
// //         className="absolute inset-0 -z-10"
// //         animate={{
// //           backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
// //         }}
// //         transition={{
// //           duration: 14,
// //           repeat: Infinity,
// //           ease: 'linear',
// //         }}
// //         style={{
// //           background:
// //             'linear-gradient(120deg, #020617, #450a0a, #7f1d1d, #020617)',
// //           backgroundSize: '300% 300%',
// //         }}
// //       />
// //       <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.25),transparent_60%)]" />

// //       <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
// //         {/* Heading */}
// //         <div className="text-center mb-12">
// //           <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white">
// //             Services <span className="text-red-500">We Offer</span>
// //           </h2>
// //           <p className="mt-4 text-lg text-slate-300 max-w-3xl mx-auto">
// //             Enterprise consulting and recruitment solutions designed for performance, compliance, and scalable growth.
// //           </p>
// //         </div>

// //         {/* Controls Row (Buttons + Progress) */}
// //         <div className="flex items-center gap-4 mb-8">
// //           {/* Buttons */}
// //           <div className="flex gap-3">
// //             <button
// //               onClick={prev}
// //               className="p-3 rounded-full bg-white/90 hover:bg-white shadow-md hover:shadow-red-500/30 transition-all"
// //               aria-label="Previous service"
// //             >
// //               <ChevronLeft className="w-5 h-5 text-red-700" />
// //             </button>

// //             <button
// //               onClick={next}
// //               className="p-3 rounded-full bg-white/90 hover:bg-white shadow-md hover:shadow-red-500/30 transition-all"
// //               aria-label="Next service"
// //             >
// //               <ChevronRight className="w-5 h-5 text-red-700" />
// //             </button>
// //           </div>

// //           {/* Progress Bar */}
// //           <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
// //             <motion.div
// //               className="h-full bg-gradient-to-r from-red-500 to-red-600"
// //               animate={{ width: `${progress}%` }}
// //               transition={{ duration: 0.4, ease: 'easeOut' }}
// //             />
// //           </div>
// //         </div>

// //         {/* Slider */}
// //         <div className="overflow-hidden">
// //           <motion.div
// //             className="flex gap-6"
// //             animate={{ x: `-${index * CARD_WIDTH}px` }}
// //             transition={{ type: 'spring', stiffness: 120, damping: 22 }}
// //           >
// //             {loopServices.map((service, i) => (
// //               <motion.article
// //                 key={i}
// //                 whileHover={{ y: -6 }}
// //                 className="min-w-[300px] max-w-[300px] bg-white/95 backdrop-blur-xl rounded-2xl border border-red-200/30 overflow-hidden hover:border-red-400 hover:shadow-xl hover:shadow-red-500/20 transition-all duration-300 flex flex-col"
// //               >
// //                 <div className="h-1.5 bg-gradient-to-r from-red-500 to-red-600 w-full" />

// //                 <div className="p-6 flex flex-col flex-grow">
// //                   <div className="mb-4">
// //                     <service.icon className="h-10 w-10 text-red-600" />
// //                   </div>

// //                   <h3 className="text-lg font-semibold mb-2 text-slate-900">
// //                     {service.title}
// //                   </h3>

// //                   <p className="text-slate-700 text-sm leading-relaxed mb-5 flex-grow">
// //                     {service.description}
// //                   </p>

// //                   <a
// //                     href={service.slug}
// //                     className="inline-flex items-center text-red-600 hover:text-red-700 font-semibold text-sm"
// //                   >
// //                     Learn More →
// //                   </a>
// //                 </div>
// //               </motion.article>
// //             ))}
// //           </motion.div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }




// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   Code2,
//   FileText,
//   Users,
//   Globe,
//   Briefcase,
//   Search,
//   ChevronLeft,
//   ChevronRight,
//   ArrowRight,
// } from "lucide-react";

// // Animation variants
// const fadeInUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.7, ease: "easeOut" },
//   },
// };

// const stagger = {
//   hidden: {},
//   visible: {
//     transition: { staggerChildren: 0.15 },
//   },
// };

// // Icon mapping (component references, not JSX)
// const iconMap = {
//   "Technology Consulting": Code2,
//   "Proposal Development": FileText,
//   "Permanent Staffing": Users,
//   "Global Recruitment": Globe,
//   "Staff Augmentation": Briefcase,
//   "Recruitment Process Outsourcing": Search,
//   RPO: Search,
// };

// export default function ServicesSection() {
//   const [services, setServices] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const CARD_WIDTH = 320;
//   const [index, setIndex] = useState(0);

//   const next = () => setIndex((i) => i + 1);
//   const prev = () => setIndex((i) => i - 1);

//   // Fetch services
//   useEffect(() => {
//     const fetchServices = async () => {
//       try {
//         const res = await fetch("http://127.0.0.1:8000/api/services");
//         if (!res.ok) throw new Error(`API error: ${res.status}`);

//         const data = await res.json();

//         // Handle both array and { data: [] }
//         let list = Array.isArray(data) ? data : data.data || [];

//         // Filter inactive (if exists)
//         list = list.filter((s) => s.active !== false);

//         console.log("Fetched services:", list);

//         setServices(list);
//       } catch (err) {
//         setError(err.message);
//         console.error("Fetch error:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchServices();
//   }, []);

//   // Infinite loop list
//   const loopServices = [...services, ...services, ...services];

//   // Reset index for smooth looping
//   useEffect(() => {
//     if (services.length === 0) return;

//     if (index >= services.length * 2) {
//       setIndex(services.length);
//     }
//     if (index <= services.length - 1) {
//       setIndex(services.length * 2 - 1);
//     }
//   }, [index, services.length]);

//   const progress =
//     services.length > 0
//       ? ((index % services.length) / services.length) * 100
//       : 0;

//   if (loading) {
//     return (
//       <section className="relative py-20 md:py-28 overflow-hidden bg-gray-950">
//         <div className="max-w-7xl mx-auto px-5 text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-600 mx-auto mb-6"></div>
//           <p className="text-gray-400 text-xl">Loading our services...</p>
//         </div>
//       </section>
//     );
//   }

//   if (error) {
//     return (
//       <section className="relative py-20 md:py-28 overflow-hidden bg-gray-950">
//         <div className="max-w-7xl mx-auto px-5 text-center">
//           <h2 className="text-2xl font-bold text-red-600 mb-4">
//             Failed to load services
//           </h2>
//           <p className="text-gray-400 mb-6">{error}</p>
//           <button
//             onClick={() => window.location.reload()}
//             className="px-8 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
//           >
//             Try Again
//           </button>
//         </div>
//       </section>
//     );
//   }

//   if (services.length === 0) {
//     return (
//       <section className="relative py-20 md:py-28 overflow-hidden bg-gray-950">
//         <div className="max-w-7xl mx-auto px-5 text-center">
//           <h2 className="text-3xl font-bold text-white mb-4">
//             No Services Available
//           </h2>
//           <p className="text-gray-400 mb-8">
//             Please check back later or contact us directly.
//           </p>
//           <Link
//             to="/contact"
//             className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-800"
//           >
//             Contact Us <ArrowRight size={16} />
//           </Link>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="relative py-20 md:py-28 overflow-hidden bg-gray-950">
//       {/* Background */}
//       <motion.div
//         className="absolute inset-0 -z-10"
//         animate={{
//           backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
//         }}
//         transition={{
//           duration: 14,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//         style={{
//           background:
//             "linear-gradient(120deg, #020617, #450a0a, #7f1d1d, #020617)",
//           backgroundSize: "300% 300%",
//         }}
//       />

//       <div className="max-w-7xl mx-auto px-5">
//         {/* Heading */}
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white">
//             Services <span className="text-red-500">We Offer</span>
//           </h2>
//           <p className="mt-4 text-lg text-slate-300 max-w-3xl mx-auto">
//             Enterprise consulting and recruitment solutions designed for
//             performance, compliance, and scalable growth.
//           </p>
//         </div>

//         {/* Controls */}
//         <div className="flex items-center gap-4 mb-8">
//           <div className="flex gap-3">
//             <button
//               onClick={prev}
//               className="p-3 rounded-full bg-white/90 hover:bg-white shadow-md"
//             >
//               <ChevronLeft className="w-5 h-5 text-red-700" />
//             </button>

//             <button
//               onClick={next}
//               className="p-3 rounded-full bg-white/90 hover:bg-white shadow-md"
//             >
//               <ChevronRight className="w-5 h-5 text-red-700" />
//             </button>
//           </div>

//           <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
//             <motion.div
//               className="h-full bg-gradient-to-r from-red-500 to-red-600"
//               animate={{ width: `${progress}%` }}
//               transition={{ duration: 0.4, ease: "easeOut" }}
//             />
//           </div>
//         </div>

//         {/* Carousel */}
//         <div className="overflow-hidden">
//           <motion.div
//             className="flex gap-6"
//             animate={{ x: `-${index * CARD_WIDTH}px` }}
//             transition={{ type: "spring", stiffness: 120, damping: 22 }}
//           >
//             {loopServices.map((service, i) => {
//               const Icon =
//                 iconMap[service.title] || Briefcase;

//               return (
//                 <motion.article
//                   key={i}
//                   whileHover={{ y: -6 }}
//                   className="min-w-[300px] max-w-[300px] bg-white/95 rounded-2xl border overflow-hidden flex flex-col"
//                 >
//                   <div className="p-6 flex flex-col flex-grow">
//                     <Icon className="h-10 w-10 text-red-600 mb-4" />

//                     <h3 className="text-lg font-semibold mb-2 text-slate-900">
//                       {service.title}
//                     </h3>

//                     <p className="text-slate-700 text-sm mb-5 flex-grow">
//                       {service.short_description ||
//                         service.description?.substring(0, 100) + "..." ||
//                         "Service description"}
//                     </p>

//                     <Link
//                       to={`/services/${service.slug}`}
//                       className="inline-flex items-center text-red-600 hover:text-red-700 font-semibold text-sm mt-auto"
//                     >
//                       Learn More →
//                     </Link>
//                   </div>
//                 </motion.article>
//               );
//             })}
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }


// import { motion } from 'framer-motion';
// import { Link } from 'react-router-dom';
// import { useEffect, useState } from 'react';
// import {
//   Code2,
//   FileText,
//   Users,
//   Globe,
//   Briefcase,
//   Search,
//   ChevronLeft,
//   ChevronRight,
// } from 'lucide-react';

// const MotionLink = motion(Link);

// // Icon mapping (based on service title)
// const iconMap = {
//   "Technology Consulting": Code2,
//   "Proposal Development": FileText,
//   "Permanent Staffing": Users,
//   "Global Recruitment": Globe,
//   "Staff Augmentation": Briefcase,
//   "Recruitment Process Outsourcing": Search,
//   "RPO": Search,
// };

// export default function ServicesSection() {
//   const [services, setServices] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const CARD_WIDTH = 330;
//   const [index, setIndex] = useState(0);

//   const next = () => setIndex((i) => i + 1);
//   const prev = () => setIndex((i) => i - 1);

//   // Fetch services
//   useEffect(() => {
//     const fetchServices = async () => {
//       try {
//         const res = await fetch("http://127.0.0.1:8000/api/services");
//         if (!res.ok) throw new Error(`API error: ${res.status}`);

//         const data = await res.json();

//         // Handle both array and { data: [] }
//         let list = Array.isArray(data) ? data : data.data || [];

//         // Filter inactive (if exists)
//         list = list.filter((s) => s.active !== false);

//         console.log("Fetched services:", list);

//         setServices(list);
//       } catch (err) {
//         setError(err.message);
//         console.error("Fetch error:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchServices();
//   }, []);

//   // Infinite loop list
//   const loopServices = [...services, ...services, ...services];

//   // Reset index for smooth looping
//   useEffect(() => {
//     if (services.length === 0) return;

//     if (index >= services.length * 2) {
//       setIndex(services.length);
//     }
//     if (index <= services.length - 1) {
//       setIndex(services.length * 2 - 1);
//     }
//   }, [index, services.length]);

//   const progress =
//     services.length > 0
//       ? ((index % services.length) / services.length) * 100
//       : 0;

//   if (loading) {
//     return (
//       <section className="relative py-20 md:py-28 overflow-hidden">
//         <motion.div
//           className="absolute inset-0 -z-10"
//           animate={{
//             backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
//           }}
//           transition={{
//             duration: 14,
//             repeat: Infinity,
//             ease: 'linear',
//           }}
//           style={{
//             background:
//               'linear-gradient(120deg, #020617, #450a0a, #7f1d1d, #020617)',
//             backgroundSize: '300% 300%',
//           }}
//         />
//         <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.25),transparent_60%)]" />

//         <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
//           <p className="text-slate-400">Loading services...</p>
//         </div>
//       </section>
//     );
//   }

//   if (error) {
//     return (
//       <section className="relative py-20 md:py-28 overflow-hidden">
//         <motion.div
//           className="absolute inset-0 -z-10"
//           animate={{
//             backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
//           }}
//           transition={{
//             duration: 14,
//             repeat: Infinity,
//             ease: 'linear',
//           }}
//           style={{
//             background:
//               'linear-gradient(120deg, #020617, #450a0a, #7f1d1d, #020617)',
//             backgroundSize: '300% 300%',
//           }}
//         />
//         <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.25),transparent_60%)]" />

//         <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
//           <p className="text-red-500">Failed to load services: {error}</p>
//         </div>
//       </section>
//     );
//   }

//   if (services.length === 0) {
//     return (
//       <section className="relative py-20 md:py-28 overflow-hidden">
//         <motion.div
//           className="absolute inset-0 -z-10"
//           animate={{
//             backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
//           }}
//           transition={{
//             duration: 14,
//             repeat: Infinity,
//             ease: 'linear',
//           }}
//           style={{
//             background:
//               'linear-gradient(120deg, #020617, #450a0a, #7f1d1d, #020617)',
//             backgroundSize: '300% 300%',
//           }}
//         />
//         <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.25),transparent_60%)]" />

//         <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
//           <p className="text-slate-400">No services available.</p>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="relative py-20 md:py-28 overflow-hidden">
//       <motion.div
//         className="absolute inset-0 -z-10"
//         animate={{
//           backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
//         }}
//         transition={{
//           duration: 14,
//           repeat: Infinity,
//           ease: 'linear',
//         }}
//         style={{
//           background:
//             'linear-gradient(120deg, #020617, #450a0a, #7f1d1d, #020617)',
//           backgroundSize: '300% 300%',
//         }}
//       />
//       <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.25),transparent_60%)]" />

//       <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
//         <div className="text-center mb-14">
//           <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white">
//             Services <span className="text-red-500">We Offer</span>
//           </h2>
//           <p className="mt-4 text-lg text-slate-300 max-w-3xl mx-auto">
//             Enterprise consulting and recruitment solutions designed for performance, compliance, and scalable growth.
//           </p>
//         </div>

//         <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-8">
//           <div className="flex gap-3">
//             <button
//               onClick={prev}
//               className="px-4 py-3 rounded-full bg-white/95 hover:bg-white shadow-lg transition border border-white/10 text-slate-900"
//               aria-label="Previous service"
//             >
//               <ChevronLeft className="w-5 h-5" />
//             </button>

//             <button
//               onClick={next}
//               className="px-4 py-3 rounded-full bg-white/95 hover:bg-white shadow-lg transition border border-white/10 text-slate-900"
//               aria-label="Next service"
//             >
//               <ChevronRight className="w-5 h-5" />
//             </button>
//           </div>

//           <div className="flex-1 min-w-0 h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
//             <motion.div
//               className="h-full bg-gradient-to-r from-red-500 to-red-600"
//               animate={{ width: `${progress}%` }}
//               transition={{ duration: 0.4, ease: 'easeOut' }}
//             />
//           </div>
//         </div>

//         <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-2xl shadow-black/10">
//           <motion.div
//             className="flex gap-6 py-4 px-2"
//             animate={{ x: `-${index * CARD_WIDTH}px` }}
//             transition={{ type: 'spring', stiffness: 120, damping: 22 }}
//           >
//             {loopServices.map((service, i) => {
//               const Icon = iconMap[service.title] || Briefcase;

//               const shortText =
//                 (service.short_description ||
//                   service.description ||
//                   "Professional business solution.")
//                   .replace(/<[^>]+>/g, '')
//                   .slice(0, 100) + "...";

//               return (
//                 <MotionLink
//                   key={i}
//                   whileHover={{ y: -8 }}
//                   to={service.slug ? `/services/${service.slug}` : '/services'}
//                   className="group min-w-[320px] max-w-[320px] bg-white/95 backdrop-blur-xl rounded-[28px] border border-red-200/30 overflow-hidden hover:border-red-400 hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300 flex flex-col cursor-pointer"
//                   aria-label={service.title || 'Service'}
//                 >
//                   <div className="h-1.5 bg-gradient-to-r from-red-500 to-red-600 w-full" />
//                   <div className="p-7 flex flex-col flex-grow">
//                     <div className="mb-5">
//                       <Icon className="h-11 w-11 text-red-600" />
//                     </div>

//                     <h3 className="text-xl font-semibold mb-3 text-slate-900">
//                       {service.title}
//                     </h3>

//                     <p className="text-slate-700 leading-relaxed mb-6 flex-grow">
//                       {shortText}
//                     </p>

//                     <span className="inline-flex items-center text-red-600 group-hover:text-red-700 font-semibold">
//                       Learn More →
//                     </span>
//                   </div>
//                 </MotionLink>
//               );
//             })}
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }



import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  Code2,
  FileText,
  Users,
  Globe,
  Briefcase,
  Search,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const MotionLink = motion(Link);

const iconMap = {
  "Technology Consulting": Code2,
  "Proposal Development": FileText,
  "Permanent Staffing": Users,
  "Global Recruitment": Globe,
  "Staff Augmentation": Briefcase,
  "Recruitment Process Outsourcing": Search,
  "RPO": Search,
};

export default function ServicesSection() {
  const [services, setServices] = useState([]);
  const [index, setIndex] = useState(0);

  const CARD_WIDTH = 344;

  const next = () => {
    if (index < services.length - 1) {
      setIndex(index + 1);
    }
  };

  const prev = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/services");
        const data = await res.json();

        let list = Array.isArray(data) ? data : data.data || [];
        setServices(list);
      } catch (err) {
        console.log(err);
      }
    };

    fetchServices();
  }, []);

  return (
    <section className="py-20 bg-[#020617]">
      <div className="max-w-7xl mx-auto px-5">

        {/* ✅ HEADING ADDED */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">
            Services <span className="text-red-500">We Offer</span>
          </h2>
          <p className="text-gray-400 mt-3">
            Explore our professional solutions designed for your business growth
          </p>
        </div>

        {/* BUTTONS */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={prev}
            className="p-3 bg-white rounded-full shadow disabled:opacity-50"
            disabled={index === 0}
          >
            <ChevronLeft className="w-5 h-5 text-black" />
          </button>

          <button
            onClick={next}
            className="p-3 bg-white rounded-full shadow disabled:opacity-50"
            disabled={index >= services.length - 1}
          >
            <ChevronRight className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* SLIDER */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">

          <motion.div
            className="flex gap-6 py-6 px-6"
            animate={{ x: `-${index * CARD_WIDTH}px` }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          >
            {services.map((service, i) => {

              const title = service.title || service.name || "Service";
              const Icon = iconMap[title] || Briefcase;

              const shortText =
                (service.short_description ||
                  service.description ||
                  "Business solution.")
                  .replace(/<[^>]+>/g, '')
                  .slice(0, 100) + "...";

              return (
                <MotionLink
                  key={i}
                  to={`/services/${service.slug || ''}`}
                  className="min-w-[320px] max-w-[320px] bg-white rounded-3xl p-6 flex flex-col"
                >
                  <div className="h-1 bg-red-500 mb-4" />

                  <Icon className="w-10 h-10 text-red-500 mb-4" />

                  <h3 className="text-lg font-semibold mb-2 text-black">
                    {title}
                  </h3>

                  <p className="text-gray-600 text-sm flex-grow">
                    {shortText}
                  </p>

                  <span className="text-red-500 mt-4 font-semibold">
                    Learn More →
                  </span>
                </MotionLink>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}