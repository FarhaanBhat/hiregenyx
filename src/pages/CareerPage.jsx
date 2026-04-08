



  // import { useState, useEffect, useRef } from 'react';
  // import { motion, useInView, AnimatePresence } from 'framer-motion';

  // /* ─────────────────────────────────────────────
  //   ICON COMPONENTS (inline SVG – no extra deps)
  // ───────────────────────────────────────────── */
  // const Icon = {
  //   Briefcase: () => (
  //     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
  //       <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="12.01"/>
  //     </svg>
  //   ),
  //   MapPin: () => (
  //     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
  //       <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  //     </svg>
  //   ),
  //   Clock: () => (
  //     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
  //       <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  //     </svg>
  //   ),
  //   ArrowRight: () => (
  //     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
  //       <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  //     </svg>
  //   ),
  //   Upload: () => (
  //     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
  //       <polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/>
  //       <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
  //     </svg>
  //   ),
  //   User: () => (
  //     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
  //       <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  //     </svg>
  //   ),
  //   Check: () => (
  //     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
  //       <polyline points="20 6 9 17 4 12"/>
  //     </svg>
  //   ),
  //   ChevronDown: () => (
  //     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
  //       <polyline points="6 9 12 15 18 9"/>
  //     </svg>
  //   ),
  // };

  // /* ─────────────────────────────────────────────
  //   DATA
  // ───────────────────────────────────────────── */
  // const RECRUITMENT_STEPS = [
  //   {
  //     id: "01", title: "Application Submission",
  //     desc: "Submit your application through our portal. Ensure your resume is updated and tailored to the role you're applying for. Complete all required fields and attach necessary documents.",
  //     img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&q=80",
  //     tag: "Step 1",
  //   },
  //   {
  //     id: "02", title: "Initial Screening",
  //     desc: "Our recruitment team carefully reviews all applications to assess skills, relevant experience, and alignment with the role requirements within 3–5 business days.",
  //     img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80",
  //     tag: "Step 2",
  //   },
  //   {
  //     id: "03", title: "First Interview",
  //     desc: "Qualified candidates are invited for an initial interview – virtual or in-person – to discuss experience, expectations, and cultural fit with our HR team.",
  //     img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&q=80",
  //     tag: "Step 3",
  //   },
  //   {
  //     id: "04", title: "Technical Assessment",
  //     desc: "Candidates complete a role-specific technical or skill-based evaluation. This may be a timed test, take-home project, or live coding/design session.",
  //     img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
  //     tag: "Step 4",
  //   },
  //   {
  //     id: "05", title: "Final Interview & Offer",
  //     desc: "Final discussions with leadership, followed by reference checks, offer evaluation, and seamless onboarding support to set you up for success from day one.",
  //     img: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=800&q=80",
  //     tag: "Step 5",
  //   },
  // ];

  // const JOB_OPENINGS = [
  //   {
  //     id: 1,
  //     title: "Frontend Developer",
  //     stack: "React · TypeScript · Tailwind",
  //     location: "Remote / India",
  //     type: "Full Time",
  //     experience: "1–3 Years",
  //     salary: "₹8L – ₹18L",
  //     description: "Build modern, scalable UI components. Own the design-to-code pipeline and collaborate with designers to craft pixel-perfect experiences.",
  //     skills: ["React", "TypeScript", "TailwindCSS", "REST APIs"],
  //     color: "#C53030",
  //   },
  //   {
  //     id: 2,
  //     title: "Backend Developer",
  //     stack: "Node.js · Express · PostgreSQL",
  //     location: "Bangalore, India",
  //     type: "Full Time",
  //     experience: "2–4 Years",
  //     salary: "₹12L – ₹24L",
  //     description: "Design robust APIs and microservices. Work on system architecture, database optimization, and performance at scale.",
  //     skills: ["Node.js", "Express", "PostgreSQL", "Docker"],
  //     color: "#2B6CB0",
  //   },
  //   {
  //     id: 3,
  //     title: "UI/UX Designer",
  //     stack: "Figma · Prototyping · Design Systems",
  //     location: "Hybrid",
  //     type: "Contract",
  //     experience: "1–2 Years",
  //     salary: "₹6L – ₹12L",
  //     description: "Create premium UI/UX experiences. Own the design system, craft interactions, and bridge the gap between user research and engineering.",
  //     skills: ["Figma", "Prototyping", "Wireframing", "User Research"],
  //     color: "#276749",
  //   },
  //   {
  //     id: 4,
  //     title: "DevOps Engineer",
  //     stack: "AWS · Kubernetes · CI/CD",
  //     location: "Remote",
  //     type: "Full Time",
  //     experience: "3–5 Years",
  //     salary: "₹18L – ₹32L",
  //     description: "Drive infrastructure automation, cloud deployment, and security. Build CI/CD pipelines and ensure 99.9% uptime across production systems.",
  //     skills: ["AWS", "Kubernetes", "Terraform", "Jenkins"],
  //     color: "#744210",
  //   },
  //   {
  //     id: 5,
  //     title: "Product Manager",
  //     stack: "Strategy · Roadmapping · Agile",
  //     location: "Bangalore, India",
  //     type: "Full Time",
  //     experience: "4–6 Years",
  //     salary: "₹20L – ₹35L",
  //     description: "Define product vision and roadmap. Collaborate with engineering, design, and stakeholders to ship features that delight customers.",
  //     skills: ["Product Strategy", "Agile", "Jira", "Data Analysis"],
  //     color: "#553C9A",
  //   },
  //   {
  //     id: 6,
  //     title: "Data Scientist",
  //     stack: "Python · ML · Analytics",
  //     location: "Remote / Hybrid",
  //     type: "Full Time",
  //     experience: "2–4 Years",
  //     salary: "₹14L – ₹28L",
  //     description: "Build ML models and data pipelines. Transform raw data into actionable insights that drive product and business decisions.",
  //     skills: ["Python", "TensorFlow", "SQL", "Tableau"],
  //     color: "#2C7A7B",
  //   },
  // ];

  // const STATS = [
  //   { value: "500+", label: "Successful Placements" },
  //   { value: "98%", label: "Client Satisfaction" },
  //   { value: "50+", label: "Global Partners" },
  //   { value: "12+", label: "Years of Excellence" },
  // ];

  // /* ─────────────────────────────────────────────
  //   ANIMATION VARIANTS
  // ───────────────────────────────────────────── */
  // const fadeUp = {
  //   hidden: { opacity: 0, y: 50 },
  //   visible: (i = 0) => ({
  //     opacity: 1, y: 0,
  //     transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  //   }),
  // };

  // const fadeIn = {
  //   hidden: { opacity: 0 },
  //   visible: { opacity: 1, transition: { duration: 0.6 } },
  // };

  // /* ─────────────────────────────────────────────
  //   ANIMATED COUNTER
  // ───────────────────────────────────────────── */
  // function Counter({ value }) {
  //   const [count, setCount] = useState(0);
  //   const ref = useRef(null);
  //   const inView = useInView(ref, { once: true });
  //   const num = parseInt(value.replace(/\D/g, ''));
  //   const suffix = value.replace(/[\d]/g, '');

  //   useEffect(() => {
  //     if (!inView) return;
  //     let start = 0;
  //     const end = num;
  //     const duration = 2000;
  //     const step = duration / end;
  //     const timer = setInterval(() => {
  //       start += Math.ceil(end / 60);
  //       if (start >= end) { setCount(end); clearInterval(timer); }
  //       else setCount(start);
  //     }, step);
  //     return () => clearInterval(timer);
  //   }, [inView, num]);

  //   return <span ref={ref}>{count}{suffix}</span>;
  // }

  // /* ─────────────────────────────────────────────
  //   SECTION REVEAL WRAPPER
  // ───────────────────────────────────────────── */
  // function Reveal({ children, delay = 0, className = '' }) {
  //   const ref = useRef(null);
  //   const inView = useInView(ref, { once: true, margin: '-80px' });
  //   return (
  //     <motion.div
  //       ref={ref}
  //       variants={fadeUp}
  //       initial="hidden"
  //       animate={inView ? 'visible' : 'hidden'}
  //       custom={delay}
  //       className={className}
  //     >
  //       {children}
  //     </motion.div>
  //   );
  // }

  // /* ─────────────────────────────────────────────
  //   MAIN COMPONENT
  // ───────────────────────────────────────────── */
  // export default function CareerPage() {
  //   const [activeStep, setActiveStep] = useState(0);
  //   const [expandedJob, setExpandedJob] = useState(null);
  //   const [submitStatus, setSubmitStatus] = useState(null); // null | 'loading' | 'success' | 'error'

  //   const [formData, setFormData] = useState({
  //     firstName: '', lastName: '', email: '', phone: '',
  //     position: '', linkedin: '', portfolio: '', comments: '',
  //   });
  //   const [errors, setErrors] = useState({});
  //   const [profileImage, setProfileImage] = useState(null);
  //   const [imagePreview, setImagePreview] = useState(null);
  //   const [resumeFile, setResumeFile] = useState(null);
  //   const [resumeDrag, setResumeDrag] = useState(false);

  //   const handleChange = (e) => {
  //     setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  //     setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  //   };

  //   const handleImageUpload = (e) => {
  //     const file = e.target.files[0];
  //     if (!file) return;
  //     setProfileImage(file);
  //     setImagePreview(URL.createObjectURL(file));
  //     setErrors(prev => ({ ...prev, profileImage: '' }));
  //   };

  //   const handleResumeUpload = (e) => {
  //     const file = e.target.files[0];
  //     if (!file) return;
  //     setResumeFile(file);
  //     setErrors(prev => ({ ...prev, resumeFile: '' }));
  //   };

  //   const handleResumeDrop = (e) => {
  //     e.preventDefault();
  //     setResumeDrag(false);
  //     const file = e.dataTransfer.files[0];
  //     if (file) { setResumeFile(file); setErrors(prev => ({ ...prev, resumeFile: '' })); }
  //   };

  //   const validate = () => {
  //     const newErrors = {};
  //     if (!formData.firstName.trim()) newErrors.firstName = 'Required';
  //     if (!formData.lastName.trim()) newErrors.lastName = 'Required';
  //     if (!formData.email.trim()) newErrors.email = 'Required';
  //     else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
  //     if (!formData.phone.trim()) newErrors.phone = 'Required';
  //     if (!profileImage) newErrors.profileImage = 'Profile photo required';
  //     if (!resumeFile) newErrors.resumeFile = 'Resume required';
  //     setErrors(newErrors);
  //     return Object.keys(newErrors).length === 0;
  //   };

  //   const handleSubmit = async (e) => {
  //     e.preventDefault();
  //     if (!validate()) return;
  //     setSubmitStatus('loading');

  //     /* ── Backend Integration Point ──
  //       Replace the timeout below with your actual API call, e.g.:

  //       const fd = new FormData();
  //       Object.entries(formData).forEach(([k, v]) => fd.append(k, v));
  //       fd.append('profileImage', profileImage);
  //       fd.append('resume', resumeFile);

  //       const res = await fetch('/api/careers/apply', { method: 'POST', body: fd });
  //       if (!res.ok) throw new Error('Submission failed');
  //     ── ─────────────────────────────── */
  //     await new Promise(r => setTimeout(r, 2000));
  //     setSubmitStatus('success');
  //   };

  //   const scrollToForm = () => {
  //     document.getElementById('resume-section')?.scrollIntoView({ behavior: 'smooth' });
  //   };

  //   return (
  //     <div style={{ fontFamily: "'Sora', 'DM Sans', sans-serif" }}>
  //       {/* ── Google Fonts ── */}
  //       <style>{`
  //         @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

  //         * { box-sizing: border-box; }

  //         html { scroll-behavior: smooth; }

  //         :root {
  //           --red: #C53030;
  //           --red-light: #FC8181;
  //           --red-dark: #9B2C2C;
  //           --navy: #0B1F3A;
  //           --navy-mid: #132B4E;
  //           --charcoal: #1A1A2E;
  //           --surface: #0F172A;
  //           --border: rgba(255,255,255,0.08);
  //           --text-dim: rgba(255,255,255,0.55);
  //         }

  //         .grain {
  //           position: fixed; inset: 0; pointer-events: none; z-index: 999;
  //           background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  //           opacity: 0.4;
  //         }

  //         .scrollbar-hide::-webkit-scrollbar { display: none; }
  //         .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }

  //         @keyframes pulse-ring {
  //           0% { transform: scale(0.8); opacity: 1; }
  //           100% { transform: scale(2); opacity: 0; }
  //         }
  //         .pulse-ring::before {
  //           content: ''; position: absolute; inset: 0; border-radius: 50%;
  //           border: 2px solid var(--red);
  //           animation: pulse-ring 2s ease-out infinite;
  //         }

  //         @keyframes float {
  //           0%, 100% { transform: translateY(0px); }
  //           50% { transform: translateY(-12px); }
  //         }
  //         .float { animation: float 5s ease-in-out infinite; }

  //         @keyframes shimmer {
  //           0% { background-position: -200% 0; }
  //           100% { background-position: 200% 0; }
  //         }
  //         .shimmer {
  //           background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%);
  //           background-size: 200% 100%;
  //           animation: shimmer 3s infinite;
  //         }

  //         .step-btn { position: relative; overflow: hidden; }
  //         .step-btn::after {
  //           content: ''; position: absolute; inset: 0;
  //           background: linear-gradient(135deg, rgba(197,48,48,0.15), transparent);
  //           opacity: 0; transition: opacity 0.3s;
  //         }
  //         .step-btn:hover::after { opacity: 1; }
  //         .step-btn.active::after { opacity: 1; }

  //         .job-card { transition: transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s; }
  //         .job-card:hover { transform: translateY(-6px); }

  //         .form-input {
  //           width: 100%; padding: 14px 18px;
  //           background: rgba(255,255,255,0.04);
  //           border: 1px solid var(--border);
  //           border-radius: 10px;
  //           color: #fff;
  //           font-family: inherit;
  //           font-size: 14px;
  //           transition: border-color 0.3s, background 0.3s;
  //           outline: none;
  //         }
  //         .form-input::placeholder { color: rgba(255,255,255,0.3); }
  //         .form-input:focus {
  //           border-color: var(--red);
  //           background: rgba(197,48,48,0.06);
  //         }
  //         .form-input.error { border-color: #FC8181; }

  //         textarea.form-input { resize: vertical; min-height: 100px; }

  //         .tag {
  //           display: inline-flex; align-items: center; gap: 6px;
  //           padding: 4px 12px; border-radius: 999px;
  //           font-size: 11px; font-weight: 600; letter-spacing: 0.05em;
  //         }

  //         .gradient-text {
  //           background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%);
  //           -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  //         }

  //         .red-gradient-text {
  //           background: linear-gradient(135deg, #FC8181, #C53030);
  //           -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  //         }

  //         /* Scroll indicator dot */
  //         .scroll-dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.3); transition: all 0.3s; cursor: pointer; }
  //         .scroll-dot.active { background: var(--red); width: 24px; border-radius: 4px; }

  //         @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  //         .spin { animation: spin 1s linear infinite; }
  //       `}</style>

  //       <div className="grain" />

  //       {/* ══════════════════════════════════════
  //           1. HERO
  //       ══════════════════════════════════════ */}
  //       <section
  //         className="relative overflow-hidden"
  //         style={{
  //           background: 'linear-gradient(160deg, #0B1120 0%, #0B1F3A 40%, #1a0a0a 100%)',
  //           minHeight: '100vh',
  //           display: 'flex', alignItems: 'center',
  //         }}
  //       >
  //         {/* Background mesh */}
  //         <div style={{
  //           position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none',
  //         }}>
  //           <div style={{
  //             position: 'absolute', top: '-20%', left: '-10%',
  //             width: 700, height: 700, borderRadius: '50%',
  //             background: 'radial-gradient(circle, rgba(197,48,48,0.18) 0%, transparent 70%)',
  //             filter: 'blur(40px)',
  //           }} />
  //           <div style={{
  //             position: 'absolute', bottom: '-20%', right: '-10%',
  //             width: 600, height: 600, borderRadius: '50%',
  //             background: 'radial-gradient(circle, rgba(11,31,58,0.8) 0%, rgba(197,48,48,0.1) 70%)',
  //             filter: 'blur(60px)',
  //           }} />
  //           {/* Grid lines */}
  //           <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.06 }}>
  //             <defs>
  //               <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
  //                 <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1"/>
  //               </pattern>
  //             </defs>
  //             <rect width="100%" height="100%" fill="url(#grid)"/>
  //           </svg>
  //         </div>

  //         <div style={{ position: 'relative', maxWidth: 1200, margin: '0 auto', padding: '160px 40px 120px', width: '100%' }}>
  //           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>

  //             {/* Left */}
  //             <div>
  //               <motion.div
  //                 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
  //                 transition={{ duration: 0.6 }}
  //                 style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 32 }}
  //               >
  //                 <span style={{
  //                   display: 'inline-block', width: 8, height: 8, borderRadius: '50%',
  //                   background: '#48BB78', boxShadow: '0 0 12px #48BB78',
  //                 }} />
  //                 <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
  //                   We're actively hiring
  //                 </span>
  //               </motion.div>

  //               <motion.h1
  //                 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
  //                 transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
  //                 style={{ fontSize: 'clamp(40px, 5vw, 68px)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em', color: '#fff', marginBottom: 28 }}
  //               >
  //                 Shape the Future<br />
  //                 of <span className="red-gradient-text">Talent</span>
  //               </motion.h1>

  //               <motion.p
  //                 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
  //                 transition={{ duration: 0.7, delay: 0.25 }}
  //                 style={{ fontSize: 18, lineHeight: 1.75, color: 'rgba(255,255,255,0.55)', maxWidth: 440, marginBottom: 48 }}
  //               >
  //                 Join a company where innovation meets purpose. We build transformative
  //                 talent solutions for organizations across the globe.
  //               </motion.p>

  //               <motion.div
  //                 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
  //                 transition={{ duration: 0.7, delay: 0.35 }}
  //                 style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}
  //               >
  //                 <button
  //                   onClick={scrollToForm}
  //                   style={{
  //                     padding: '16px 36px', borderRadius: 12, border: 'none', cursor: 'pointer',
  //                     background: 'linear-gradient(135deg, #C53030, #9B2C2C)',
  //                     color: '#fff', fontSize: 15, fontWeight: 700, fontFamily: 'inherit',
  //                     boxShadow: '0 8px 32px rgba(197,48,48,0.4)',
  //                     transition: 'transform 0.2s, box-shadow 0.2s',
  //                   }}
  //                   onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(197,48,48,0.5)'; }}
  //                   onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(197,48,48,0.4)'; }}
  //                 >
  //                   Apply Now →
  //                 </button>
  //                 <button
  //                   onClick={() => document.getElementById('openings')?.scrollIntoView({ behavior: 'smooth' })}
  //                   style={{
  //                     padding: '16px 36px', borderRadius: 12, cursor: 'pointer',
  //                     background: 'transparent',
  //                     border: '1px solid rgba(255,255,255,0.15)',
  //                     color: '#fff', fontSize: 15, fontWeight: 600, fontFamily: 'inherit',
  //                     transition: 'background 0.2s, border-color 0.2s',
  //                   }}
  //                   onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}
  //                   onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
  //                 >
  //                   View Openings
  //                 </button>
  //               </motion.div>
  //             </div>

  //             {/* Right – Stats card */}
  //             <motion.div
  //               initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }}
  //               transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
  //               className="float"
  //               style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
  //             >
  //               {STATS.map((stat, i) => (
  //                 <div key={i} style={{
  //                   padding: '32px 24px', borderRadius: 20,
  //                   background: 'rgba(255,255,255,0.04)',
  //                   border: '1px solid rgba(255,255,255,0.08)',
  //                   backdropFilter: 'blur(20px)',
  //                   textAlign: 'center',
  //                   position: 'relative', overflow: 'hidden',
  //                 }}>
  //                   <div className="shimmer" style={{ position: 'absolute', inset: 0, borderRadius: 20 }} />
  //                   <div style={{ fontSize: 'clamp(28px, 3vw, 42px)', fontWeight: 800, color: '#FC8181', marginBottom: 8 }}>
  //                     <Counter value={stat.value} />
  //                   </div>
  //                   <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 500, letterSpacing: '0.04em' }}>
  //                     {stat.label}
  //                   </div>
  //                 </div>
  //               ))}
  //             </motion.div>

  //           </div>
  //         </div>

  //         {/* Scroll cue */}
  //         <motion.div
  //           initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
  //           style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer' }}
  //           onClick={() => document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' })}
  //         >
  //           <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Scroll</span>
  //           <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
  //             <Icon.ChevronDown />
  //           </motion.div>
  //         </motion.div>
  //       </section>

  //       {/* ══════════════════════════════════════
  //           2. RECRUITMENT PROCESS
  //       ══════════════════════════════════════ */}
  //       <section id="process" style={{ background: '#080E1A', padding: '120px 0' }}>
  //         <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px' }}>

  //           <Reveal style={{ textAlign: 'center', marginBottom: 80 }}>
  //             <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: 16 }}>How It Works</p>
  //             <h2 style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.025em' }}>
  //               Our Recruitment <span className="red-gradient-text">Process</span>
  //             </h2>
  //           </Reveal>

  //           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 60, alignItems: 'start' }}>

  //             {/* Steps */}
  //             <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
  //               {RECRUITMENT_STEPS.map((step, i) => (
  //                 <Reveal key={step.id} delay={i * 0.08}>
  //                   <button
  //                     onClick={() => setActiveStep(i)}
  //                     className={`step-btn ${activeStep === i ? 'active' : ''}`}
  //                     style={{
  //                       width: '100%', textAlign: 'left', padding: '20px 24px', borderRadius: 14,
  //                       border: `1px solid ${activeStep === i ? 'rgba(197,48,48,0.4)' : 'rgba(255,255,255,0.07)'}`,
  //                       background: activeStep === i ? 'rgba(197,48,48,0.1)' : 'rgba(255,255,255,0.03)',
  //                       cursor: 'pointer', transition: 'all 0.3s', display: 'flex', alignItems: 'center', gap: 16,
  //                       fontFamily: 'inherit',
  //                     }}
  //                   >
  //                     <span style={{
  //                       minWidth: 44, height: 44, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
  //                       background: activeStep === i ? 'rgba(197,48,48,0.25)' : 'rgba(255,255,255,0.06)',
  //                       border: `1px solid ${activeStep === i ? 'rgba(197,48,48,0.4)' : 'rgba(255,255,255,0.1)'}`,
  //                       fontSize: 13, fontWeight: 700, color: activeStep === i ? '#FC8181' : 'rgba(255,255,255,0.5)',
  //                     }}>
  //                       {step.id}
  //                     </span>
  //                     <div>
  //                       <div style={{ fontSize: 15, fontWeight: 600, color: activeStep === i ? '#fff' : 'rgba(255,255,255,0.7)' }}>
  //                         {step.title}
  //                       </div>
  //                       <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{step.tag}</div>
  //                     </div>
  //                     <div style={{ marginLeft: 'auto', opacity: activeStep === i ? 1 : 0, transition: 'opacity 0.3s', color: '#FC8181' }}>
  //                       <Icon.ArrowRight />
  //                     </div>
  //                   </button>
  //                 </Reveal>
  //               ))}
  //             </div>

  //             {/* Preview card */}
  //             <div style={{ position: 'sticky', top: 100 }}>
  //               <AnimatePresence mode="wait">
  //                 <motion.div
  //                   key={activeStep}
  //                   initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
  //                   transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
  //                   style={{
  //                     borderRadius: 24, overflow: 'hidden',
  //                     border: '1px solid rgba(255,255,255,0.08)',
  //                     background: 'rgba(255,255,255,0.03)',
  //                   }}
  //                 >
  //                   <div style={{ position: 'relative', overflow: 'hidden', height: 280 }}>
  //                     <img
  //                       src={RECRUITMENT_STEPS[activeStep].img}
  //                       alt=""
  //                       style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
  //                       onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
  //                       onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
  //                     />
  //                     <div style={{
  //                       position: 'absolute', inset: 0,
  //                       background: 'linear-gradient(to top, rgba(8,14,26,0.9) 0%, transparent 60%)',
  //                     }} />
  //                     <div style={{ position: 'absolute', bottom: 20, left: 24 }}>
  //                       <span className="tag" style={{ background: 'rgba(197,48,48,0.25)', color: '#FC8181', border: '1px solid rgba(197,48,48,0.3)' }}>
  //                         {RECRUITMENT_STEPS[activeStep].tag}
  //                       </span>
  //                     </div>
  //                   </div>
  //                   <div style={{ padding: '28px 28px 32px' }}>
  //                     <h3 style={{ fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 14 }}>
  //                       {RECRUITMENT_STEPS[activeStep].title}
  //                     </h3>
  //                     <p style={{ fontSize: 15, lineHeight: 1.75, color: 'rgba(255,255,255,0.55)' }}>
  //                       {RECRUITMENT_STEPS[activeStep].desc}
  //                     </p>
  //                   </div>
  //                 </motion.div>
  //               </AnimatePresence>

  //               {/* Dot nav */}
  //               <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 20 }}>
  //                 {RECRUITMENT_STEPS.map((_, i) => (
  //                   <button
  //                     key={i}
  //                     onClick={() => setActiveStep(i)}
  //                     className={`scroll-dot ${activeStep === i ? 'active' : ''}`}
  //                     style={{ border: 'none', cursor: 'pointer', padding: 0, transition: 'all 0.3s' }}
  //                   />
  //                 ))}
  //               </div>
  //             </div>

  //           </div>
  //         </div>
  //       </section>

  //       {/* ══════════════════════════════════════
  //           3. JOB OPENINGS
  //       ══════════════════════════════════════ */}
  //       <section id="openings" style={{ background: '#0B1120', padding: '120px 0' }}>
  //         <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px' }}>

  //           <Reveal style={{ textAlign: 'center', marginBottom: 80 }}>
  //             <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: 16 }}>Open Roles</p>
  //             <h2 style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.025em', marginBottom: 20 }}>
  //               Current <span className="red-gradient-text">Job Openings</span>
  //             </h2>
  //             <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.45)', maxWidth: 480, margin: '0 auto' }}>
  //               Explore opportunities built for ambitious individuals ready to make an impact.
  //             </p>
  //           </Reveal>

  //           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 24 }}>
  //             {JOB_OPENINGS.map((job, i) => (
  //               <Reveal key={job.id} delay={i * 0.06}>
  //                 <div
  //                   className="job-card"
  //                   style={{
  //                     borderRadius: 20, overflow: 'hidden',
  //                     border: '1px solid rgba(255,255,255,0.08)',
  //                     background: 'rgba(255,255,255,0.03)',
  //                     cursor: 'pointer',
  //                     boxShadow: expandedJob === job.id ? `0 0 0 2px ${job.color}` : 'none',
  //                   }}
  //                   onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
  //                 >
  //                   {/* Color bar */}
  //                   <div style={{ height: 4, background: `linear-gradient(90deg, ${job.color}, transparent)` }} />

  //                   <div style={{ padding: '28px 28px 24px' }}>
  //                     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
  //                       <span className="tag" style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.08)' }}>
  //                         {job.type}
  //                       </span>
  //                       <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', fontWeight: 500 }}>{job.salary}</span>
  //                     </div>

  //                     <h3 style={{ fontSize: 20, fontWeight: 700, color: '#fff', marginBottom: 6 }}>{job.title}</h3>
  //                     <p style={{ fontSize: 13, color: job.color === '#C53030' ? '#FC8181' : 'rgba(255,255,255,0.4)', marginBottom: 16, fontWeight: 500 }}>{job.stack}</p>

  //                     <div style={{ display: 'flex', gap: 20, marginBottom: 20 }}>
  //                       <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
  //                         <Icon.MapPin />{job.location}
  //                       </div>
  //                       <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
  //                         <Icon.Clock />{job.experience}
  //                       </div>
  //                     </div>

  //                     <AnimatePresence>
  //                       {expandedJob === job.id && (
  //                         <motion.div
  //                           initial={{ opacity: 0, height: 0 }}
  //                           animate={{ opacity: 1, height: 'auto' }}
  //                           exit={{ opacity: 0, height: 0 }}
  //                           transition={{ duration: 0.35 }}
  //                           style={{ overflow: 'hidden' }}
  //                         >
  //                           <p style={{ fontSize: 14, lineHeight: 1.7, color: 'rgba(255,255,255,0.5)', marginBottom: 20 }}>
  //                             {job.description}
  //                           </p>
  //                           <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
  //                             {job.skills.map(s => (
  //                               <span key={s} className="tag" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.1)', fontSize: 12 }}>
  //                                 {s}
  //                               </span>
  //                             ))}
  //                           </div>
  //                         </motion.div>
  //                       )}
  //                     </AnimatePresence>

  //                     <button
  //                       onClick={(e) => { e.stopPropagation(); scrollToForm(); }}
  //                       style={{
  //                         width: '100%', padding: '13px 0', borderRadius: 10, border: 'none', cursor: 'pointer',
  //                         background: 'linear-gradient(135deg, #C53030, #9B2C2C)',
  //                         color: '#fff', fontSize: 14, fontWeight: 700, fontFamily: 'inherit',
  //                         transition: 'opacity 0.2s',
  //                       }}
  //                       onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
  //                       onMouseLeave={e => e.currentTarget.style.opacity = '1'}
  //                     >
  //                       Apply for this Role
  //                     </button>
  //                   </div>
  //                 </div>
  //               </Reveal>
  //             ))}
  //           </div>

  //         </div>
  //       </section>

  //       {/* ══════════════════════════════════════
  //           4. WHY JOIN US
  //       ══════════════════════════════════════ */}
  //       <section style={{ background: '#080E1A', padding: '120px 0' }}>
  //         <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px' }}>
  //           <Reveal style={{ textAlign: 'center', marginBottom: 80 }}>
  //             <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: 16 }}>Benefits</p>
  //             <h2 style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.025em' }}>
  //               Why <span className="red-gradient-text">Work With Us</span>
  //             </h2>
  //           </Reveal>

  //           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
  //             {[
  //               { icon: '🚀', title: 'Growth-First Culture', desc: 'Clear career ladders, quarterly reviews, and learning budgets to accelerate your trajectory.' },
  //               { icon: '🌍', title: 'Remote-Friendly', desc: 'Flexible work arrangements with async-first communication and optional hub offices.' },
  //               { icon: '💡', title: 'Innovative Environment', desc: 'Work on cutting-edge talent technology serving Fortune 500 clients globally.' },
  //               { icon: '🏥', title: 'Premium Benefits', desc: 'Comprehensive health, dental, vision, and wellness stipend for you and your family.' },
  //               { icon: '⚡', title: 'High Ownership', desc: 'Ship fast with end-to-end ownership. No bureaucracy. Real impact from day one.' },
  //               { icon: '🎓', title: 'L&D Budget', desc: '₹50K annual learning budget – courses, certifications, conferences, books.' },
  //             ].map((item, i) => (
  //               <Reveal key={i} delay={i * 0.06}>
  //                 <div
  //                   style={{
  //                     padding: '28px 24px', borderRadius: 16,
  //                     border: '1px solid rgba(255,255,255,0.07)',
  //                     background: 'rgba(255,255,255,0.03)',
  //                     transition: 'border-color 0.3s, background 0.3s',
  //                   }}
  //                   onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(197,48,48,0.3)'; e.currentTarget.style.background = 'rgba(197,48,48,0.05)'; }}
  //                   onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
  //                 >
  //                   <div style={{ fontSize: 32, marginBottom: 16 }}>{item.icon}</div>
  //                   <h4 style={{ fontSize: 17, fontWeight: 700, color: '#fff', marginBottom: 10 }}>{item.title}</h4>
  //                   <p style={{ fontSize: 14, lineHeight: 1.7, color: 'rgba(255,255,255,0.45)' }}>{item.desc}</p>
  //                 </div>
  //               </Reveal>
  //             ))}
  //           </div>
  //         </div>
  //       </section>

  //       {/* ══════════════════════════════════════
  //           5. RESUME / APPLY FORM
  //       ══════════════════════════════════════ */}
  //       <section id="resume-section" style={{
  //         background: 'linear-gradient(160deg, #0B1120 0%, #0B1F3A 50%, #1a0a0a 100%)',
  //         padding: '120px 0',
  //         position: 'relative', overflow: 'hidden',
  //       }}>
  //         <div style={{
  //           position: 'absolute', top: '-30%', right: '-15%',
  //           width: 600, height: 600, borderRadius: '50%',
  //           background: 'radial-gradient(circle, rgba(197,48,48,0.15) 0%, transparent 70%)',
  //           filter: 'blur(60px)', pointerEvents: 'none',
  //         }} />

  //         <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px', position: 'relative' }}>
  //           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 80, alignItems: 'start' }}>

  //             {/* Left copy */}
  //             <div style={{ paddingTop: 20 }}>
  //               <Reveal>
  //                 <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--red)', marginBottom: 16 }}>Apply Now</p>
  //                 <h2 style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.025em', marginBottom: 24 }}>
  //                   Ready to <span className="red-gradient-text">Join Our Team?</span>
  //                 </h2>
  //                 <p style={{ fontSize: 16, lineHeight: 1.8, color: 'rgba(255,255,255,0.5)', marginBottom: 48 }}>
  //                   Submit your profile and our talent team will match you with the right opportunity.
  //                   We respond to every application within 3 business days.
  //                 </p>
  //               </Reveal>

  //               <Reveal delay={0.1}>
  //                 <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
  //                   {[
  //                     { step: '01', text: 'Fill in your details & upload your resume' },
  //                     { step: '02', text: 'Our team reviews your profile within 3 days' },
  //                     { step: '03', text: 'Get matched with the perfect role' },
  //                     { step: '04', text: 'Interview, offer, and onboard!' },
  //                   ].map((item, i) => (
  //                     <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
  //                       <div style={{
  //                         minWidth: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
  //                         background: 'rgba(197,48,48,0.15)', border: '1px solid rgba(197,48,48,0.25)',
  //                         fontSize: 12, fontWeight: 700, color: '#FC8181',
  //                       }}>
  //                         {item.step}
  //                       </div>
  //                       <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', paddingTop: 10, lineHeight: 1.5 }}>{item.text}</p>
  //                     </div>
  //                   ))}
  //                 </div>
  //               </Reveal>
  //             </div>


  //       {/* ══════════════════════════════════════
  //           6. FOOTER CTA
  //       ══════════════════════════════════════ */}
  //       <section style={{ background: '#080E1A', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '80px 40px', textAlign: 'center' }}>
  //         <Reveal>
  //           <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em' }}>
  //             © {new Date().getFullYear()} · Talent Solutions Inc. · Built with passion for great careers.
  //           </p>
  //         </Reveal>
  //       </section>

  //     </div>
  //   );
  // }



  


//   import React, { useState } from "react";

// const CareerPage = () => {

//   /* ================= RECRUITMENT STATE ================= */
//   const [activeStep, setActiveStep] = useState(0);

//   const recruitmentSteps = [
//     {
//       id: 1,
//       title: "Application Submission",
//       desc:
//         "Submit your application through our online portal. Ensure your resume is updated and tailored to the role you’re applying for.",
//       img: "https://imgs.search.brave.com/liutofXKlWc2F6NMW7Ct4PpHy6-fBn_Bsl1etkSVa78/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9vbmxp/bmUtZm9ybS1maWxs/aW5nLWNvbmNlcHQt/dXNpbmctbGFwdG9w/LWRhdGEtZW50cnkt/ZGlnaXRhbC1hcHBs/aWNhdGlvbi1zdWJt/aXNzaW9uLXByb2Nl/c3MtcGVyc29uLWZp/bGxpbmctb3V0LTM4/MzQzNzQzNC5qcGc",
//     },
//     {
//       id: 2,
//       title: "Initial Screening",
//       desc:
//         "Our recruitment team reviews applications to assess skills, experience, and alignment with the role requirements.",
//       img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
//     },
//     {
//       id: 3,
//       title: "First Interview",
//       desc:
//         "Qualified candidates are invited for an initial interview to discuss experience, expectations, and cultural fit.",
//       img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
//     },
//     {
//       id: 4,
//       title: "Technical / Skill Assessment",
//       desc:
//         "Candidates may complete a technical or skill-based evaluation depending on the role.",
//       img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
//     },
//     {
//       id: 5,
//       title: "Final Interview",
//       desc:
//         "Final discussions with leadership followed by offer evaluation and onboarding.",
//       img: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c",
//     },
//   ];

//   /* ================= JOB OPENINGS ================= */
//   const jobOpenings = [
//     {
//       id: 1,
//       title: "Frontend Developer (React)",
//       location: "Remote / India",
//       type: "Full Time",
//       experience: "1–3 Years",
//       description:
//         "Build modern, scalable UI components using React and Tailwind.",
//     },
//     {
//       id: 2,
//       title: "Backend Developer (Node.js)",
//       location: "Bangalore, India",
//       type: "Full Time",
//       experience: "2–4 Years",
//       description:
//         "Design APIs and backend services using Node.js and Express.",
//     },
//     {
//       id: 3,
//       title: "UI/UX Designer",
//       location: "Hybrid",
//       type: "Contract",
//       experience: "1–2 Years",
//       description:
//         "Create premium UI/UX experiences and scalable design systems.",
//     },
//   ];

//   /* ================= RESUME STATE ================= */
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     comments: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [profileImage, setProfileImage] = useState(null);
//   const [imagePreview, setImagePreview] = useState(null);
//   const [resumeFile, setResumeFile] = useState(null);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" });
//   };

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     setProfileImage(file);
//     setImagePreview(URL.createObjectURL(file));
//     setErrors({ ...errors, profileImage: "" });
//   };

//   const handleResumeUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     setResumeFile(file);
//     setErrors({ ...errors, resumeFile: "" });
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
//     if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
//     if (!formData.email.trim()) newErrors.email = "Email is required";
//     if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
//     if (!profileImage) newErrors.profileImage = "Profile image is required";
//     if (!resumeFile) newErrors.resumeFile = "Resume file is required";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;
//     alert("Application submitted successfully!");
//   };

//   return (
//     <>
      // {/* ================= HERO SECTION ================= */}
      // <section className="relative bg-black text-white overflow-hidden py-40">
      //   <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-red-600/20 blur-[120px]" />
      //   <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-700/10 blur-[100px]" />

      //   <div className="relative max-w-5xl mx-auto px-6 text-center">
      //     <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
      //       Discover Inspiring Career <br />
      //       <span className="text-[#B91C1C]">Opportunities</span>
      //     </h1>
      //     <p className="mt-6 text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
      //       Find meaningful roles that align with your ambition and talent.
      //     </p>
      //   </div>
      // </section>

//       {/* ================= RECRUITMENT PROCESS ================= */}
//       <section className="py-28 bg-[#f7f9fc]">
//         <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
//           <div className="bg-white rounded-3xl shadow-xl border overflow-hidden">
//             <div key={activeStep}>
//               <img
//                 src={recruitmentSteps[activeStep].img}
//                 alt=""
//                 className="w-full h-[300px] object-cover"
//               />
//               <div className="p-8">
//                 <h3 className="text-xl font-bold">What to Do</h3>
//                 <p className="mt-4 text-gray-600">
//                   {recruitmentSteps[activeStep].desc}
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div>
//             <h2 className="text-4xl  text-[#B91C1C] font-extrabold mb-12">
//               Our Recruitment <br />
//               <span className="text-[#B91C1C]">Process</span>
//             </h2>
// <div className="space-y-5">
//   {recruitmentSteps.map((step, index) => (
//     <button
//       key={step.id}
//       onClick={() => setActiveStep(index)}
//       className={`w-full text-left px-6 py-5 rounded-full transition ${
//         activeStep === index
//           ? "bg-[#0b1f3a] text-white shadow-lg"
//           : "bg-[#eef1fb] text-gray-700 hover:bg-[#e4e9f9]"
//       }`}
//     >
//       {step.id}. {step.title}
//     </button>
//   ))}
// </div>
//           </div>
//         </div>
//       </section>

//       {/* ================= JOB OPENINGS ================= */}
//       {/* <section className="relative py-28">
//         <div className="absolute inset-0 bg-black/80" />

//         <div className="relative max-w-7xl mx-auto px-6">
//           <div className="text-center max-w-2xl mx-auto mb-20 text-white">
//             <h2 className="text-4xl font-extrabold">
//               Current <span className="text-[#B91C1C]">Job Openings</span>
//             </h2>
//             <p className="mt-4 text-gray-300">
//               Find a role that matches your skills and career aspirations.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
//             {jobOpenings.map((job, i) => (
//               <div
//                 key={job.id}
//                 className="group relative bg-white rounded-3xl p-8 border shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_90px_-25px_rgba(255,0,0,0.35)] animate-jobCard"
//                 style={{ animationDelay: `${i * 120}ms` }}
//               >
//                 <span className="inline-block mb-4 px-4 py-1 bg-red-100 text-[#B91C1C] rounded-full text-xs font-semibold">
//                   {job.type}
//                 </span>

//                 <h3 className="text-xl font-bold mb-3 group-hover:text-red-600 transition">
//                   {job.title}
//                 </h3>

//                 <p className="text-gray-600 mb-6">{job.description}</p>

//                 <div className="text-sm text-gray-500 space-y-1">
//                   <p>📍 {job.location}</p>
//                   <p>💼 {job.experience}</p>
//                 </div>

//                 <button
//                   onClick={() => {
//                     const section = document.getElementById("resume-section");
//                     section?.scrollIntoView({ behavior: "smooth" });
//                   }}
//                   className="mt-8 w-full py-3 rounded-xl bg-black text-white font-semibold hover:bg-[#B91C1C] transition"
//                 >
//                   Apply Now
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section> */}

//       <section className="relative py-28 overflow-hidden">

//   {/* BACKGROUND GRADIENT */}
//   <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0b1f3a] to-[#1a0a0a]" />

//   {/* GLOW EFFECT */}
//   <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-red-600/20 blur-[120px]" />
//   <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-700/10 blur-[100px]" />

//   <div className="relative max-w-7xl mx-auto px-6">

//     {/* HEADER */}
//     <div className="text-center max-w-2xl mx-auto mb-20 text-white">
//       <h2 className="text-4xl font-extrabold">
//         Current <span className="text-[#B91C1C]">Job Openings</span>
//       </h2>
//       <p className="mt-4 text-gray-300">
//         Find a role that matches your skills and career aspirations.
//       </p>
//     </div>

//     {/* GRID */}
//     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

//       {jobOpenings.map((job, i) => (

//         <div
//           key={job.id}
//           className="group relative rounded-3xl p-[1px] transition-all duration-500 hover:-translate-y-3"
//           style={{ animationDelay: `${i * 120}ms` }}
//         >

//           {/* GRADIENT BORDER */}
//           <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-red-500/40 via-transparent to-red-500/20 opacity-0 group-hover:opacity-100 transition duration-500 blur-[2px]" />

//           {/* CARD */}
//           <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] transition-all duration-500 group-hover:bg-white/10">

//             {/* TAG */}
//             <span className="inline-block mb-4 px-4 py-1 bg-red-500/10 text-red-400 rounded-full text-xs font-semibold border border-red-500/20">
//               {job.type}
//             </span>

//             {/* TITLE */}
//             <h3 className="text-xl font-bold mb-3 text-white transition group-hover:text-red-400">
//               {job.title}
//             </h3>

//             {/* DESCRIPTION */}
//             <p className="text-gray-300 mb-6">
//               {job.description}
//             </p>

//             {/* DETAILS */}
//             <div className="text-sm text-gray-400 space-y-1">
//               <p>📍 {job.location}</p>
//               <p>💼 {job.experience}</p>
//             </div>

//             {/* BUTTON */}
//             <button
//               onClick={() => {
//                 const section = document.getElementById("resume-section");
//                 section?.scrollIntoView({ behavior: "smooth" });
//               }}
//               className="mt-8 w-full py-3 rounded-xl font-semibold 
//               bg-white text-black 
//               transition-all duration-300
//               hover:bg-red-500 hover:text-white 
//               hover:shadow-lg hover:shadow-red-500/30"
//             >
//               Apply Now
//             </button>

//           </div>

//         </div>

//       ))}

//     </div>

//   </div>
// </section>

//  <section id="application-form" className="py-24 bg-slate-900">
//         <div className="max-w-5xl mx-auto px-6">
//           <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            
//             {/* Form Info Section */}
//             <div className="lg:w-1/3 bg-[#0b1f3a] p-10 md:p-14 text-white">
//               <h2 className="text-3xl font-bold mb-6">Apply <br/>Today</h2>
//               <p className="text-gray-400 mb-8 leading-relaxed">Fill out the form and attach your CV. Our hiring team will get back to you shortly.</p>
//               <div className="space-y-6 pt-6 border-t border-white/10">
//                 <div className="flex items-center gap-4">
//                   <div className="text-2xl">📧</div>
//                   <div>
//                     <p className="text-xs text-gray-500 font-bold uppercase">Email</p>
//                     <p className="text-sm font-bold">careers@company.com</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Actual Form */}
//             <form onSubmit={handleSubmit} className="lg:w-2/3 p-10 md:p-14">
//               <div className="grid md:grid-cols-2 gap-8 mb-8">
//                 <div>
//                   <label className="block text-xs font-black uppercase text-gray-400 mb-2">First Name</label>
//                   <input type="text" name="first_name" value={formData.first_name} onChange={handleInputChange} className={`w-full border-b-2 py-2 outline-none transition-colors ${errors.first_name ? 'border-red-500' : 'border-gray-200 focus:border-red-600'}`} placeholder="John" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-black uppercase text-gray-400 mb-2">Last Name</label>
//                   <input type="text" name="last_name" value={formData.last_name} onChange={handleInputChange} className="w-full border-b-2 border-gray-200 focus:border-red-600 py-2 outline-none transition-colors" placeholder="Doe" />
//                 </div>
//               </div>

//               <div className="grid md:grid-cols-2 gap-8 mb-8">
//                 <div>
//                   <label className="block text-xs font-black uppercase text-gray-400 mb-2">Email Address</label>
//                   <input type="email" name="email" value={formData.email} onChange={handleInputChange} className={`w-full border-b-2 py-2 outline-none transition-colors ${errors.email ? 'border-red-500' : 'border-gray-200 focus:border-red-600'}`} placeholder="john@example.com" />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-black uppercase text-gray-400 mb-2">Target Position</label>
//                   <select name="job_id" value={formData.job_id} onChange={handleInputChange} className={`w-full border-b-2 py-2 bg-white outline-none transition-colors cursor-pointer ${errors.job_id ? 'border-red-500' : 'border-gray-200 focus:border-red-600'}`}>
//                     <option value="">Select a role</option>
//                     {jobOpenings.map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
//                   </select>
//                 </div>
//               </div>

//               <div className="mb-8">
//                 <label className="block text-xs font-black uppercase text-gray-400 mb-2">Cover Letter / Message</label>
//                 <textarea name="cover_letter" value={formData.cover_letter} onChange={handleInputChange} rows="3" className="w-full border-b-2 border-gray-200 focus:border-red-600 py-2 outline-none transition-colors resize-none" placeholder="Briefly describe why you're a good fit..."></textarea>
//               </div>

//               <div className="mb-12">
//                 <label className="block text-xs font-black uppercase text-gray-400 mb-4">Resume / CV (PDF Only)</label>
//                 <div 
//                   onClick={() => resumeInputRef.current.click()}
//                   className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${resumeFile ? 'border-green-500 bg-green-50' : 'border-gray-100 hover:border-red-500 bg-gray-50'}`}
//                 >
//                   <p className="text-sm font-bold text-slate-700">
//                     {resumeFile ? `Selected: ${resumeFile.name}` : "Drop your file here or click to browse"}
//                   </p>
//                   <input type="file" ref={resumeInputRef} onChange={handleFileChange} className="hidden" accept=".pdf" />
//                 </div>
//                 {errors.resume_file && <p className="text-red-500 text-[10px] mt-2 font-black uppercase tracking-widest">{errors.resume_file}</p>}
//               </div>

//               <button 
//                 disabled={loading}
//                 className="w-full bg-red-600 text-white font-bold py-5 rounded-2xl hover:bg-slate-900 transition-all duration-300 shadow-xl shadow-red-500/20 disabled:bg-gray-400"
//               >
//                 {loading ? "Submitting Application..." : "Submit Application"}
//               </button>
//             </form>

//           </div>
//         </div>
//       </section>


//     </>
//   );
// };

// export default CareerPage;


// import React, { useState, useRef } from "react";

// const CareerPage = () => {
//   /* ================= RECRUITMENT STATE ================= */
//   const [activeStep, setActiveStep] = useState(0);

//   const recruitmentSteps = [
//     {
//       id: 1,
//       title: "Application Submission",
//       desc: "Submit your application through our online portal. Ensure your resume is updated and tailored to the role you’re applying for.",
//       img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop",
//     },
//     {
//       id: 2,
//       title: "Initial Screening",
//       desc: "Our recruitment team reviews applications to assess skills, experience, and alignment with the role requirements.",
//       img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
//     },
//     {
//       id: 3,
//       title: "First Interview",
//       desc: "Qualified candidates are invited for an initial interview to discuss experience, expectations, and cultural fit.",
//       img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
//     },
//     {
//       id: 4,
//       title: "Technical / Skill Assessment",
//       desc: "Candidates may complete a technical or skill-based evaluation depending on the role.",
//       img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
//     },
//     {
//       id: 5,
//       title: "Final Interview",
//       desc: "Final discussions with leadership followed by offer evaluation and onboarding.",
//       img: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c",
//     },
//   ];

//   /* ================= JOB OPENINGS ================= */
//   const jobOpenings = [
//     {
//       id: 1,
//       title: "Frontend Developer (React)",
//       location: "Remote / India",
//       type: "Full Time",
//       experience: "1–3 Years",
//       description: "Build modern, scalable UI components using React and Tailwind.",
//     },
//     {
//       id: 2,
//       title: "Backend Developer (Node.js)",
//       location: "Bangalore, India",
//       type: "Full Time",
//       experience: "2–4 Years",
//       description: "Design APIs and backend services using Node.js and Express.",
//     },
//     {
//       id: 3,
//       title: "UI/UX Designer",
//       location: "Hybrid",
//       type: "Contract",
//       experience: "1–2 Years",
//       description: "Create premium UI/UX experiences and scalable design systems.",
//     },
//   ];

//   /* ================= APPLICATION STATE ================= */
//   const [formData, setFormData] = useState({
//     first_name: "",
//     last_name: "",
//     email: "",
//     job_id: "",
//     cover_letter: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [resumeFile, setResumeFile] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const resumeInputRef = useRef(null); // Fixes the missing ref error

//   // Fixes the missing handleInputChange error
//   const handleInputChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" });
//   };

//   // Fixes the missing handleFileChange error
//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setResumeFile(file);
//       setErrors({ ...errors, resume_file: "" });
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.first_name.trim()) newErrors.first_name = "First name is required";
//     if (!formData.email.trim()) newErrors.email = "Email is required";
//     if (!formData.job_id) newErrors.job_id = "Please select a position";
//     if (!resumeFile) newErrors.resume_file = "Resume file is required";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;
    
//     setLoading(true);
//     // Simulate API Call
//     setTimeout(() => {
//         alert("Application submitted successfully!");
//         setLoading(false);
//         setFormData({ first_name: "", last_name: "", email: "", job_id: "", cover_letter: "" });
//         setResumeFile(null);
//     }, 1500);
//   };

//   return (
//     <>
// {/* ================= HERO SECTION (REFINED) ================= */}
//        {/* ================= HERO SECTION ================= */}
//        <section className="relative bg-black text-white overflow-hidden py-40">
//          <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-red-600/20 blur-[120px]" />
//          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-700/10 blur-[100px]" />

//          <div className="relative max-w-5xl mx-auto px-6 text-center">
//            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
//              Discover Inspiring Career <br />
//              <span className="text-[#B91C1C]">Opportunities</span>
//            </h1>
//            <p className="mt-6 text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
//              Find meaningful roles that align with your ambition and talent.
//            </p>
//          </div>
//        </section>
  

//       {/* ================= RECRUITMENT PROCESS ================= */}
//       <section className="py-28 bg-[#f7f9fc]">
//         <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
//           <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden transition-all duration-500">
//             <div key={activeStep}>
//               <img
//                 src={recruitmentSteps[activeStep].img}
//                 alt=""
//                 className="w-full h-[350px] object-cover"
//               />
//               <div className="p-10">
//                 <h3 className="text-2xl font-black text-slate-900 mb-4">{recruitmentSteps[activeStep].title}</h3>
//                 <p className="text-gray-600 text-lg leading-relaxed">
//                   {recruitmentSteps[activeStep].desc}
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div>
//             <h2 className="text-4xl md:text-5xl text-slate-900 font-black mb-12">
//               Our Hiring <br />
//               <span className="text-[#B91C1C]">Framework</span>
//             </h2>
//             <div className="space-y-4">
//               {recruitmentSteps.map((step, index) => (
//                 <button
//                   key={step.id}
//                   onClick={() => setActiveStep(index)}
//                   className={`w-full text-left px-8 py-6 rounded-2xl font-bold transition-all duration-300 flex items-center gap-6 ${
//                     activeStep === index
//                       ? "bg-[#0b1f3a] text-white shadow-xl translate-x-4"
//                       : "bg-white text-gray-400 border border-gray-100 hover:border-red-200"
//                   }`}
//                 >
//                   <span className="text-2xl opacity-30">0{step.id}</span>
//                   {step.title}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ================= JOB OPENINGS ================= */}
//       <section id="job-openings-section" className="relative py-32 overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0b1f3a] to-[#1a0a0a]" />
//         <div className="relative max-w-7xl mx-auto px-6">
//           <div className="text-center max-w-2xl mx-auto mb-20 text-white">
//             <h2 className="text-5xl font-black mb-6">
//               Current <span className="text-[#B91C1C]">Opportunities</span>
//             </h2>
//             <p className="text-gray-400 text-lg">
//               Find a role that matches your skills and career aspirations.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
//             {jobOpenings.map((job, i) => (
//               <div
//                 key={job.id}
//                 className="group relative rounded-[2rem] p-[1px] transition-all duration-500 hover:-translate-y-3"
//               >
//                 <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-red-500/40 via-transparent to-red-500/20 opacity-0 group-hover:opacity-100 transition duration-500 blur-[2px]" />
//                 <div className="relative bg-white/5 backdrop-blur-xl rounded-[2rem] p-8 border border-white/10 h-full flex flex-col transition-all duration-500 group-hover:bg-white/10">
//                   <span className="inline-block mb-4 px-4 py-1 bg-red-500/10 text-red-400 rounded-full text-[10px] font-black tracking-widest uppercase border border-red-500/20">
//                     {job.type}
//                   </span>
//                   <h3 className="text-2xl font-bold mb-3 text-white transition group-hover:text-red-400">
//                     {job.title}
//                   </h3>
//                   <p className="text-gray-400 mb-8 text-sm leading-relaxed flex-grow">
//                     {job.description}
//                   </p>
//                   <div className="text-xs text-gray-500 space-y-2 mb-8">
//                     <p>📍 {job.location}</p>
//                     <p>💼 {job.experience}</p>
//                   </div>
//                   <button
//                     onClick={() => {
//                       setFormData({...formData, job_id: job.id}); // Auto-select job
//                       document.getElementById("application-form").scrollIntoView({ behavior: "smooth" });
//                     }}
//                     className="w-full py-4 rounded-xl font-bold bg-white text-black transition-all duration-300 hover:bg-red-500 hover:text-white"
//                   >
//                     Apply Now
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ================= APPLICATION FORM ================= */}
//       <section id="application-form" className="py-24 bg-slate-50">
//         <div className="max-w-6xl mx-auto px-6">
//           <div className="bg-white rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] flex flex-col lg:flex-row border border-gray-100">
            
//             {/* Form Info Section */}
//             <div className="lg:w-1/3 bg-[#0b1f3a] p-12 md:p-16 text-white flex flex-col justify-between">
//               <div>
//                 <h2 className="text-4xl font-black mb-6 leading-tight">Apply <br/>Position</h2>
//                 <p className="text-gray-400 mb-8 leading-relaxed">Fill out the form and attach your CV. Our hiring team will get back to you shortly.</p>
//               </div>
//               <div className="space-y-6 pt-6 border-t border-white/10">
//                 <div className="flex items-center gap-4">
//                   <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-xl">📧</div>
//                   <div>
//                     <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Email Us</p>
//                     <p className="text-sm font-bold">careers@company.com</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Actual Form */}
//             <form onSubmit={handleSubmit} className="lg:w-2/3 p-12 md:p-16">
//               <div className="grid md:grid-cols-2 gap-8 mb-8">
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">First Name</label>
//                   <input type="text" name="first_name" value={formData.first_name} onChange={handleInputChange} className={`w-full border-b-2 py-3 outline-none font-bold transition-colors ${errors.first_name ? 'border-red-500' : 'border-gray-100 focus:border-red-600'}`} placeholder="John" />
//                 </div>
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-black-400 tracking-widest mb-2">Last Name</label>
//                   <input type="text" name="last_name" value={formData.last_name} onChange={handleInputChange} className="w-full border-b-2 border-gray-100 focus:border-red-600 py-3 outline-none font-bold transition-colors" placeholder="Doe" />
//                 </div>
//               </div>

//               <div className="grid md:grid-cols-2 gap-8 mb-8">
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Email Address</label>
//                   <input type="email" name="email" value={formData.email} onChange={handleInputChange} className={`w-full border-b-2 py-3 outline-none font-bold transition-colors ${errors.email ? 'border-red-500' : 'border-gray-100 focus:border-red-600'}`} placeholder="john@example.com" />
//                 </div>
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Target Position</label>
//                   <select name="job_id" value={formData.job_id} onChange={handleInputChange} className={`w-full border-b-2 py-3 bg-white outline-none font-bold transition-colors cursor-pointer ${errors.job_id ? 'border-red-500' : 'border-gray-100 focus:border-red-600'}`}>
//                     <option value="">Select a role</option>
//                     {jobOpenings.map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
//                   </select>
//                 </div>
//               </div>

//               <div className="mb-8">
//                 <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Cover Letter / Message</label>
//                 <textarea name="cover_letter" value={formData.cover_letter} onChange={handleInputChange} rows="3" className="w-full border-b-2 border-gray-100 focus:border-red-600 py-3 outline-none font-bold transition-colors resize-none" placeholder="Describe your experience..."></textarea>
//               </div>

//               <div className="mb-12">
//                 <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-4">Resume / CV (PDF Only)</label>
//                 <div 
//                   onClick={() => resumeInputRef.current.click()}
//                   className={`border-2 border-dashed rounded-[1.5rem] p-10 text-center cursor-pointer transition-all ${resumeFile ? 'border-green-500 bg-green-50' : 'border-gray-100 hover:border-red-500 bg-gray-50'}`}
//                 >
//                   <p className="text-base font-bold text-slate-700">
//                     {resumeFile ? `✅ ${resumeFile.name}` : "Drop your file here or click to browse"}
//                   </p>
//                   <input type="file" ref={resumeInputRef} onChange={handleFileChange} className="hidden" accept=".pdf" />
//                 </div>
//                 {errors.resume_file && <p className="text-red-500 text-[10px] mt-2 font-black uppercase">{errors.resume_file}</p>}
//               </div>

//               <button 
//                 disabled={loading}
//                 className="w-full bg-red-600 text-black font-black py-6 rounded-2xl hover:bg-slate-900 transition-all duration-500 shadow-xl shadow-red-500/20 disabled:bg-gray-300"
//               >
//                 {loading ? "TRANSMITTING..." : "SUBMIT APPLICATION"}
//               </button>
//             </form>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default CareerPage;


// import React, { useState, useEffect, useRef } from "react";

// const CareerPage = () => {
//   /* ================= RECRUITMENT STATE ================= */
//   const [activeStep, setActiveStep] = useState(0);

//   const recruitmentSteps = [
//     {
//       id: 1,
//       title: "Application Submission",
//       desc: "Submit your application through our online portal. Ensure your resume is updated and tailored to the role you’re applying for.",
//       img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop",
//     },
//     {
//       id: 2,
//       title: "Initial Screening",
//       desc: "Our recruitment team reviews applications to assess skills, experience, and alignment with the role requirements.",
//       img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
//     },
//     {
//       id: 3,
//       title: "First Interview",
//       desc: "Qualified candidates are invited for an initial interview to discuss experience, expectations, and cultural fit.",
//       img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
//     },
//     {
//       id: 4,
//       title: "Technical / Skill Assessment",
//       desc: "Candidates may complete a technical or skill-based evaluation depending on the role.",
//       img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
//     },
//     {
//       id: 5,
//       title: "Final Interview",
//       desc: "Final discussions with leadership followed by offer evaluation and onboarding.",
//       img: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c",
//     },
//   ];

//   /* ================= DYNAMIC JOB OPENINGS ================= */
//   const [jobs, setJobs] = useState([]);
//   const [loadingJobs, setLoadingJobs] = useState(true);

//   useEffect(() => {
//     fetch("http://127.0.0.1:8000/api/job-openings")
//       .then((res) => res.json())
//       .then((data) => {
//         setJobs(data.data || []);
//         setLoadingJobs(false);
//       })
//       .catch(() => setLoadingJobs(false));
//   }, []);

//   /* ================= APPLICATION STATE ================= */
//   const [formData, setFormData] = useState({
//     first_name: "",
//     last_name: "",
//     email: "",
//     job_id: "",
//     cover_letter: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [resumeFile, setResumeFile] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const resumeInputRef = useRef(null);

//   const handleInputChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" });
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setResumeFile(file);
//       setErrors({ ...errors, resume_file: "" });
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.first_name.trim()) newErrors.first_name = "First name is required";
//     if (!formData.email.trim()) newErrors.email = "Email is required";
//     if (!formData.job_id) newErrors.job_id = "Please select a position";
//     if (!resumeFile) newErrors.resume_file = "Resume file is required";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     if (!validateForm()) return;

// //     setLoading(true);

// //     const fd = new FormData();
// //     fd.append("name", `${formData.first_name} ${formData.last_name}`);
// //     fd.append("email", formData.email);
// //     fd.append("phone", "");
// //     fd.append("job_title", jobs.find(j => j.id === parseInt(formData.job_id))?.title || "");
// //     fd.append("cover_letter", formData.cover_letter || "");
// //     if (resumeFile) fd.append("resume", resumeFile);

// //     try {
// //     const res = await fetch("http://127.0.0.1:8000/api/job-applications", {
// //   method: "POST",
// //   headers: {
// //     Accept: "application/json", // ✅ THIS FIXES EVERYTHING
// //   },
// //   body: fd,
// // });

// //       if (res.ok) {
// //         alert("Application submitted successfully!");
// //         setFormData({ first_name: "", last_name: "", email: "", job_id: "", cover_letter: "" });
// //         setResumeFile(null);
// //       } else {
// //         alert("Failed to submit. Please try again.");
// //       }
// //     } catch (err) {
// //       alert("Network error. Please check your connection.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// const handleSubmit = async (e) => {
//   e.preventDefault();
//   if (!validateForm()) return;

//   setLoading(true);

//   const fd = new FormData();
//   fd.append("name", `${formData.first_name} ${formData.last_name}`);
//   fd.append("email", formData.email);
//   fd.append("phone", formData.phone || "");
//   fd.append("job_title", jobs.find(j => j.id === parseInt(formData.job_id))?.title || "");
//   fd.append("cover_letter", formData.cover_letter || "");

//   if (resumeFile) {
//     fd.append("resume", resumeFile);
//   }

//   try {
//     const res = await fetch("http://127.0.0.1:8000/api/job-applications", {
//   method: "POST",
//   headers: {
//     Accept: "application/json", // 🔥 MUST
//   },
//   body: fd,
// });

//     const data = await res.json();

//     if (res.ok) {
//       alert("Application submitted successfully!");
//       setFormData({ first_name: "", last_name: "", email: "", job_id: "", cover_letter: "" });
//       setResumeFile(null);
//     } else {
//       alert(data.message || "Validation failed. Please check all fields.");
//     }
//   } catch (err) {
//     console.error(err)
//     alert("Network error. Please check your connection.");
//   } finally {
//     setLoading(false);
//   }
// };
//   return (
//     <>
//       {/* HERO SECTION */}
//       <section className="relative bg-black text-white overflow-hidden py-40">
//         <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-red-600/20 blur-[120px]" />
//         <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-700/10 blur-[100px]" />

//         <div className="relative max-w-5xl mx-auto px-6 text-center">
//           <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
//             Discover Inspiring Career <br />
//             <span className="text-[#B91C1C]">Opportunities</span>
//           </h1>
//           <p className="mt-6 text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
//             Find meaningful roles that align with your ambition and talent.
//           </p>
//         </div>
//       </section>

//       {/* RECRUITMENT PROCESS */}
//       <section className="py-28 bg-[#f7f9fc]">
//         <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
//           <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden">
//             <div key={activeStep}>
//               <img
//                 src={recruitmentSteps[activeStep].img}
//                 alt=""
//                 className="w-full h-[350px] object-cover"
//               />
//               <div className="p-10">
//                 <h3 className="text-2xl font-black text-slate-900 mb-4">{recruitmentSteps[activeStep].title}</h3>
//                 <p className="text-gray-600 text-lg leading-relaxed">
//                   {recruitmentSteps[activeStep].desc}
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div>
//             <h2 className="text-4xl md:text-5xl text-slate-900 font-black mb-12">
//               Our Hiring <br />
//               <span className="text-[#B91C1C]">Framework</span>
//             </h2>
//             <div className="space-y-4">
//               {recruitmentSteps.map((step, index) => (
//                 <button
//                   key={step.id}
//                   onClick={() => setActiveStep(index)}
//                   className={`w-full text-left px-8 py-6 rounded-2xl font-bold transition-all duration-300 flex items-center gap-6 ${
//                     activeStep === index
//                       ? "bg-[#0b1f3a] text-white shadow-xl translate-x-4"
//                       : "bg-white text-gray-400 border border-gray-100 hover:border-red-200"
//                   }`}
//                 >
//                   <span className="text-2xl opacity-30">0{step.id}</span>
//                   {step.title}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* JOB OPENINGS */}
//       <section id="job-openings-section" className="relative py-32 overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0b1f3a] to-[#1a0a0a]" />
//         <div className="relative max-w-7xl mx-auto px-6">
//           <div className="text-center max-w-2xl mx-auto mb-20 text-white">
//             <h2 className="text-5xl font-black mb-6">
//               Current <span className="text-[#B91C1C]">Opportunities</span>
//             </h2>
//             <p className="text-gray-400 text-lg">
//               Find a role that matches your skills and career aspirations.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
//             {jobs.map((job) => (
//               <div
//                 key={job.id}
//                 className="group relative rounded-[2rem] p-[1px] transition-all duration-500 hover:-translate-y-3"
//               >
//                 <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-red-500/40 via-transparent to-red-500/20 opacity-0 group-hover:opacity-100 transition duration-500 blur-[2px]" />
//                 <div className="relative bg-white/5 backdrop-blur-xl rounded-[2rem] p-8 border border-white/10 h-full flex flex-col">
//                   <span className="inline-block mb-4 px-4 py-1 bg-red-500/10 text-red-400 rounded-full text-[10px] font-black tracking-widest uppercase border border-red-500/20">
//                     {job.type}
//                   </span>
//                   <h3 className="text-2xl font-bold mb-3 text-white transition group-hover:text-red-400">
//                     {job.title}
//                   </h3>
//                   <p className="text-gray-400 mb-8 text-sm leading-relaxed flex-grow">
//                     {job.description}
//                   </p>
//                   <div className="text-xs text-gray-500 space-y-2 mb-8">
//                     <p>📍 {job.location}</p>
//                     <p>💼 {job.experience}</p>
//                   </div>
//                   <button
//                     onClick={() => {
//                       setFormData({ ...formData, job_id: job.id });
//                       document.getElementById("application-form").scrollIntoView({ behavior: "smooth" });
//                     }}
//                     className="w-full py-4 rounded-xl font-bold bg-white text-black transition-all duration-300 hover:bg-red-500 hover:text-white"
//                   >
//                     Apply Now
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* APPLICATION FORM */}
//       <section id="application-form" className="py-24 bg-slate-50">
//         <div className="max-w-6xl mx-auto px-6">
//           <div className="bg-white rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] flex flex-col lg:flex-row border border-gray-100">
            
//             {/* Left Info */}
//             <div className="lg:w-1/3 bg-[#0b1f3a] p-12 md:p-16 text-white flex flex-col justify-between">
//               <div>
//                 <h2 className="text-4xl font-black mb-6 leading-tight">Apply <br/>Position</h2>
//                 <p className="text-gray-400 mb-8 leading-relaxed">Fill out the form and attach your CV. Our hiring team will get back to you shortly.</p>
//               </div>
//               <div className="space-y-6 pt-6 border-t border-white/10">
//                 <div className="flex items-center gap-4">
//                   <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-xl">📧</div>
//                   <div>
//                     <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Email Us</p>
//                     <p className="text-sm font-bold">careers@hiregenyx.com</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Form */}
//             <form onSubmit={handleSubmit} className="lg:w-2/3 p-12 md:p-16">
//               <div className="grid md:grid-cols-2 gap-8 mb-8">
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">First Name</label>
//                   <input 
//                     type="text" 
//                     name="first_name" 
//                     value={formData.first_name} 
//                     onChange={handleInputChange} 
//                     className={`w-full border-b-2 py-3 outline-none font-bold transition-colors ${errors.first_name ? 'border-red-500' : 'border-gray-100 focus:border-red-600'}`} 
//                     placeholder="John" 
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Last Name</label>
//                   <input 
//                     type="text" 
//                     name="last_name" 
//                     value={formData.last_name} 
//                     onChange={handleInputChange} 
//                     className="w-full border-b-2 border-gray-100 focus:border-red-600 py-3 outline-none font-bold transition-colors" 
//                     placeholder="Doe" 
//                   />
//                 </div>
//               </div>

//               <div className="grid md:grid-cols-2 gap-8 mb-8">
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Email Address</label>
//                   <input 
//                     type="email" 
//                     name="email" 
//                     value={formData.email} 
//                     onChange={handleInputChange} 
//                     className={`w-full border-b-2 py-3 outline-none font-bold transition-colors ${errors.email ? 'border-red-500' : 'border-gray-100 focus:border-red-600'}`} 
//                     placeholder="john@example.com" 
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Target Position</label>
//                   <select 
//                     name="job_id" 
//                     value={formData.job_id} 
//                     onChange={handleInputChange} 
//                     className={`w-full border-b-2 py-3 bg-white outline-none font-bold transition-colors cursor-pointer ${errors.job_id ? 'border-red-500' : 'border-gray-100 focus:border-red-600'}`}
//                   >
//                     <option value="">Select a role</option>
//                     {jobs.map(j => (
//                       <option key={j.id} value={j.id}>{j.title}</option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="mb-8">
//                 <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Cover Letter / Message</label>
//                 <textarea 
//                   name="cover_letter" 
//                   value={formData.cover_letter} 
//                   onChange={handleInputChange} 
//                   rows="3" 
//                   className="w-full border-b-2 border-gray-100 focus:border-red-600 py-3 outline-none font-bold transition-colors resize-none" 
//                   placeholder="Describe your experience..."
//                 ></textarea>
//               </div>

//               {/* Professional Resume Section */}
//               <div className="mb-12">
//                 <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-3">Resume / CV (PDF Only)</label>
//                 <div 
//                   onClick={() => resumeInputRef.current.click()}
//                   className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all hover:border-red-500 hover:bg-red-50 ${
//                     resumeFile ? 'border-green-500 bg-green-50' : 'border-gray-200'
//                   }`}
//                 >
//                   <input 
//                     type="file" 
//                     ref={resumeInputRef} 
//                     onChange={handleFileChange} 
//                     className="hidden" 
//                     accept=".pdf" 
//                   />
//                   <p className="text-sm font-semibold text-slate-700">
//                     {resumeFile ? `✅ ${resumeFile.name}` : "Click or drag your PDF resume here"}
//                   </p>
//                   <p className="text-xs text-gray-500 mt-1">Maximum 5MB • PDF format only</p>
//                 </div>
//                 {errors.resume_file && <p className="text-red-500 text-[10px] mt-2 font-black uppercase">{errors.resume_file}</p>}
//               </div>

//               <button 
//                 disabled={loading}
//                 className="w-full bg-red-600 text-black font-black py-6 rounded-2xl hover:bg-slate-900 transition-all duration-500 shadow-xl shadow-red-500/20 disabled:bg-gray-300"
//               >
//                 {loading ? "TRANSMITTING..." : "SUBMIT APPLICATION"}
//               </button>
//             </form>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default CareerPage;


// import React, { useState, useEffect, useRef } from "react";

// const CareerPage = () => {
//   /* ================= RECRUITMENT STATE ================= */
//   const [activeStep, setActiveStep] = useState(0);

//   const recruitmentSteps = [
//     {
//       id: 1,
//       title: "Application Submission",
//       desc: "Submit your application through our online portal. Ensure your resume is updated and tailored to the role you’re applying for.",
//       img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop",
//     },
//     {
//       id: 2,
//       title: "Initial Screening",
//       desc: "Our recruitment team reviews applications to assess skills, experience, and alignment with the role requirements.",
//       img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
//     },
//     {
//       id: 3,
//       title: "First Interview",
//       desc: "Qualified candidates are invited for an initial interview to discuss experience, expectations, and cultural fit.",
//       img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
//     },
//     {
//       id: 4,
//       title: "Technical / Skill Assessment",
//       desc: "Candidates may complete a technical or skill-based evaluation depending on the role.",
//       img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
//     },
//     {
//       id: 5,
//       title: "Final Interview",
//       desc: "Final discussions with leadership followed by offer evaluation and onboarding.",
//       img: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c",
//     },
//   ];

//   /* ================= DYNAMIC JOB OPENINGS ================= */
//   const [jobs, setJobs] = useState([]);
//   const [loadingJobs, setLoadingJobs] = useState(true);

//   useEffect(() => {
//     fetch("http://127.0.0.1:8000/api/job-openings")
//       .then((res) => res.json())
//       .then((data) => {
//         setJobs(data.data || []);
//         setLoadingJobs(false);
//       })
//       .catch(() => setLoadingJobs(false));
//   }, []);



//   /* ================= APPLICATION STATE ================= */
//   const [formData, setFormData] = useState({
//     first_name: "",
//     last_name: "",
//     email: "",
//     job_id: "",
//     cover_letter: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [resumeFile, setResumeFile] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const resumeInputRef = useRef(null);

//   const handleInputChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" });
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (file.type !== "application/pdf") {
//         setErrors({ ...errors, resume_file: "Only PDF files are allowed" });
//         return;
//       }
//       setResumeFile(file);
//       setErrors({ ...errors, resume_file: "" });
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.first_name.trim()) newErrors.first_name = "First name is required";
//     if (!formData.email.trim()) newErrors.email = "Email is required";
//     if (!formData.job_id) newErrors.job_id = "Please select a position";
//     if (!resumeFile) newErrors.resume_file = "Resume file is required";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     setLoading(true);

//     const fd = new FormData();
//     fd.append("name", `${formData.first_name} ${formData.last_name}`);
//     fd.append("email", formData.email);
//     fd.append("phone", "");
//     fd.append("job_title", jobs.find(j => j.id === parseInt(formData.job_id))?.title || "");
//     fd.append("cover_letter", formData.cover_letter || "");

//     if (resumeFile) {
//       fd.append("resume", resumeFile);
//     }

//     try {
//       const res = await fetch("http://127.0.0.1:8000/api/job-applications", {
//         method: "POST",
//         body: fd,
//       });

//       const data = await res.json();

//       if (res.ok) {
//         alert("Application submitted successfully!");
//         setFormData({ first_name: "", last_name: "", email: "", job_id: "", cover_letter: "" });
//         setResumeFile(null);
//       } else {
//         // Show Laravel validation errors
//         let errorMsg = data.message || "Validation failed. Please check all fields.";
//         if (data.errors) {
//           errorMsg = Object.values(data.errors).flat().join("\n");
//         }
//         alert(errorMsg);
//       }
//     } catch (err) {
//       console.error("Submission error:", err);
//       alert("Network error. Please check your connection.");
//     } finally {
//       setLoading(false);
//     }
//   };
//   return (
//     <>
//       {/* HERO SECTION */}
//       <section className="relative bg-black text-white overflow-hidden py-40">
//         <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-red-600/20 blur-[120px]" />
//         <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-700/10 blur-[100px]" />

//         <div className="relative max-w-5xl mx-auto px-6 text-center">
//           <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
//             Discover Inspiring Career <br />
//             <span className="text-[#B91C1C]">Opportunities</span>
//           </h1>
//           <p className="mt-6 text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
//             Find meaningful roles that align with your ambition and talent.
//           </p>
//         </div>
//       </section>

//       {/* RECRUITMENT PROCESS */}
//       <section className="py-28 bg-[#f7f9fc]">
//         <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
//           <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden">
//             <div key={activeStep}>
//               <img
//                 src={recruitmentSteps[activeStep].img}
//                 alt=""
//                 className="w-full h-[350px] object-cover"
//               />
//               <div className="p-10">
//                 <h3 className="text-2xl font-black text-slate-900 mb-4">{recruitmentSteps[activeStep].title}</h3>
//                 <p className="text-gray-600 text-lg leading-relaxed">
//                   {recruitmentSteps[activeStep].desc}
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div>
//             <h2 className="text-4xl md:text-5xl text-slate-900 font-black mb-12">
//               Our Hiring <br />
//               <span className="text-[#B91C1C]">Framework</span>
//             </h2>
//             <div className="space-y-4">
//               {recruitmentSteps.map((step, index) => (
//                 <button
//                   key={step.id}
//                   onClick={() => setActiveStep(index)}
//                   className={`w-full text-left px-8 py-6 rounded-2xl font-bold transition-all duration-300 flex items-center gap-6 ${
//                     activeStep === index
//                       ? "bg-[#0b1f3a] text-white shadow-xl translate-x-4"
//                       : "bg-white text-gray-400 border border-gray-100 hover:border-red-200"
//                   }`}
//                 >
//                   <span className="text-2xl opacity-30">0{step.id}</span>
//                   {step.title}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* JOB OPENINGS */}
//       <section id="job-openings-section" className="relative py-32 overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0b1f3a] to-[#1a0a0a]" />
//         <div className="relative max-w-7xl mx-auto px-6">
//           <div className="text-center max-w-2xl mx-auto mb-20 text-white">
//             <h2 className="text-5xl font-black mb-6">
//               Current <span className="text-[#B91C1C]">Opportunities</span>
//             </h2>
//             <p className="text-gray-400 text-lg">
//               Find a role that matches your skills and career aspirations.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
//             {jobs.map((job) => (
//               <div
//                 key={job.id}
//                 className="group relative rounded-[2rem] p-[1px] transition-all duration-500 hover:-translate-y-3"
//               >
//                 <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-red-500/40 via-transparent to-red-500/20 opacity-0 group-hover:opacity-100 transition duration-500 blur-[2px]" />
//                 <div className="relative bg-white/5 backdrop-blur-xl rounded-[2rem] p-8 border border-white/10 h-full flex flex-col">
//                   <span className="inline-block mb-4 px-4 py-1 bg-red-500/10 text-red-400 rounded-full text-[10px] font-black tracking-widest uppercase border border-red-500/20">
//                     {job.type}
//                   </span>
//                   <h3 className="text-2xl font-bold mb-3 text-white transition group-hover:text-red-400">
//                     {job.title}
//                   </h3>
//                   <p className="text-gray-400 mb-8 text-sm leading-relaxed flex-grow">
//                     {job.description}
//                   </p>
//                   <div className="text-xs text-gray-500 space-y-2 mb-8">
//                     <p>📍 {job.location}</p>
//                     <p>💼 {job.experience}</p>
//                   </div>
//                   <button
//                     onClick={() => {
//                       setFormData({ ...formData, job_id: job.id });
//                       document.getElementById("application-form").scrollIntoView({ behavior: "smooth" });
//                     }}
//                     className="w-full py-4 rounded-xl font-bold bg-white text-black transition-all duration-300 hover:bg-red-500 hover:text-white"
//                   >
//                     Apply Now
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* APPLICATION FORM */}
//       <section id="application-form" className="py-24 bg-slate-50">
//         <div className="max-w-6xl mx-auto px-6">
//           <div className="bg-white rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] flex flex-col lg:flex-row border border-gray-100">
            
//             {/* Left Info */}
//             <div className="lg:w-1/3 bg-[#0b1f3a] p-12 md:p-16 text-white flex flex-col justify-between">
//               <div>
//                 <h2 className="text-4xl font-black mb-6 leading-tight">Apply <br/>Position</h2>
//                 <p className="text-gray-400 mb-8 leading-relaxed">Fill out the form and attach your CV. Our hiring team will get back to you shortly.</p>
//               </div>
//               <div className="space-y-6 pt-6 border-t border-white/10">
//                 <div className="flex items-center gap-4">
//                   <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-xl">📧</div>
//                   <div>
//                     <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Email Us</p>
//                     <p className="text-sm font-bold">careers@hiregenyx.com</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Form */}
//             <form onSubmit={handleSubmit} className="lg:w-2/3 p-12 md:p-16">
//               <div className="grid md:grid-cols-2 gap-8 mb-8">
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">First Name</label>
//                   <input 
//                     type="text" 
//                     name="first_name" 
//                     value={formData.first_name} 
//                     onChange={handleInputChange} 
//                     className={`w-full border-b-2 py-3 outline-none font-bold transition-colors ${errors.first_name ? 'border-red-500' : 'border-gray-100 focus:border-red-600'}`} 
//                     placeholder="John" 
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Last Name</label>
//                   <input 
//                     type="text" 
//                     name="last_name" 
//                     value={formData.last_name} 
//                     onChange={handleInputChange} 
//                     className="w-full border-b-2 border-gray-100 focus:border-red-600 py-3 outline-none font-bold transition-colors" 
//                     placeholder="Doe" 
//                   />
//                 </div>
//               </div>

//               <div className="grid md:grid-cols-2 gap-8 mb-8">
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Email Address</label>
//                   <input 
//                     type="email" 
//                     name="email" 
//                     value={formData.email} 
//                     onChange={handleInputChange} 
//                     className={`w-full border-b-2 py-3 outline-none font-bold transition-colors ${errors.email ? 'border-red-500' : 'border-gray-100 focus:border-red-600'}`} 
//                     placeholder="john@example.com" 
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Target Position</label>
//                   <select 
//                     name="job_id" 
//                     value={formData.job_id} 
//                     onChange={handleInputChange} 
//                     className={`w-full border-b-2 py-3 bg-white outline-none font-bold transition-colors cursor-pointer ${errors.job_id ? 'border-red-500' : 'border-gray-100 focus:border-red-600'}`}
//                   >
//                     <option value="">Select a role</option>
//                     {jobs.map(j => (
//                       <option key={j.id} value={j.id}>{j.title}</option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="mb-8">
//                 <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Cover Letter / Message</label>
//                 <textarea 
//                   name="cover_letter" 
//                   value={formData.cover_letter} 
//                   onChange={handleInputChange} 
//                   rows="3" 
//                   className="w-full border-b-2 border-gray-100 focus:border-red-600 py-3 outline-none font-bold transition-colors resize-none" 
//                   placeholder="Describe your experience..."
//                 ></textarea>
//               </div>

//               {/* Resume Section */}
//               <div className="mb-12">
//                 <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-3">Resume / CV (PDF Only)</label>
//                 <div 
//                   onClick={() => resumeInputRef.current.click()}
//                   className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all hover:border-red-500 hover:bg-red-50 ${
//                     resumeFile ? 'border-green-500 bg-green-50' : 'border-gray-200'
//                   }`}
//                 >
//                   <input 
//                     type="file" 
//                     ref={resumeInputRef} 
//                     onChange={handleFileChange} 
//                     className="hidden" 
//                     accept=".pdf" 
//                   />
//                   <p className="text-sm font-semibold text-slate-700">
//                     {resumeFile ? `✅ ${resumeFile.name}` : "Click or drag your PDF resume here"}
//                   </p>
//                   <p className="text-xs text-gray-500 mt-1">Maximum 5MB • PDF format only</p>
//                 </div>
//                 {errors.resume_file && <p className="text-red-500 text-[10px] mt-2 font-black uppercase">{errors.resume_file}</p>}
//               </div>

//               <button 
//                 disabled={loading}
//                 className="w-full bg-red-600 text-black font-black py-6 rounded-2xl hover:bg-slate-900 transition-all duration-500 shadow-xl shadow-red-500/20 disabled:bg-gray-300"
//               >
//                 {loading ? "TRANSMITTING..." : "SUBMIT APPLICATION"}
//               </button>
//             </form>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default CareerPage;



// import React, { useState, useEffect, useRef } from "react";

// const CareerPage = () => {
//   /* ================= RECRUITMENT STATE ================= */
//   const [activeStep, setActiveStep] = useState(0);

//   const recruitmentSteps = [
//     {
//       id: 1,
//       title: "Application Submission",
//       desc: "Submit your application through our online portal. Ensure your resume is updated and tailored to the role you’re applying for.",
//       img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop",
//     },
//     {
//       id: 2,
//       title: "Initial Screening",
//       desc: "Our recruitment team reviews applications to assess skills, experience, and alignment with the role requirements.",
//       img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
//     },
//     {
//       id: 3,
//       title: "First Interview",
//       desc: "Qualified candidates are invited for an initial interview to discuss experience, expectations, and cultural fit.",
//       img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
//     },
//     {
//       id: 4,
//       title: "Technical / Skill Assessment",
//       desc: "Candidates may complete a technical or skill-based evaluation depending on the role.",
//       img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
//     },
//     {
//       id: 5,
//       title: "Final Interview",
//       desc: "Final discussions with leadership followed by offer evaluation and onboarding.",
//       img: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c",
//     },
//   ];

//   /* ================= JWT TOKEN & JOBS ================= */
//   const [token, setToken] = useState(localStorage.getItem("token") || "");
//   const [jobs, setJobs] = useState([]);
//   const [loadingJobs, setLoadingJobs] = useState(true);

//   /* ================= APPLICATION STATE ================= */
//   const [formData, setFormData] = useState({
//     first_name: "",
//     last_name: "",
//     email: "",
//     job_id: "",
//     cover_letter: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [resumeFile, setResumeFile] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const resumeInputRef = useRef(null);

//   // Fetch Job Openings (Public)
//   useEffect(() => {
//     fetch("http://127.0.0.1:8000/api/job-openings")
//       .then((res) => res.json())
//       .then((data) => {
//         setJobs(data.data || []);
//         setLoadingJobs(false);
//       })
//       .catch(() => setLoadingJobs(false));
//   }, []);

//   // Load token from localStorage
//   useEffect(() => {
//     const savedToken = localStorage.getItem("token");
//     if (savedToken) setToken(savedToken);
//   }, []);

//   const handleInputChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" });
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (file.type !== "application/pdf") {
//         setErrors({ ...errors, resume_file: "Only PDF files are allowed" });
//         return;
//       }
//       setResumeFile(file);
//       setErrors({ ...errors, resume_file: "" });
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.first_name.trim()) newErrors.first_name = "First name is required";
//     if (!formData.email.trim()) newErrors.email = "Email is required";
//     if (!formData.job_id) newErrors.job_id = "Please select a position";
//     if (!resumeFile) newErrors.resume_file = "Resume file is required";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     setLoading(true);

//     const fd = new FormData();
//     fd.append("name", `${formData.first_name} ${formData.last_name}`);
//     fd.append("email", formData.email);
//     fd.append("phone", "");
//     fd.append("job_title", jobs.find(j => j.id === parseInt(formData.job_id))?.title || "");
//     fd.append("cover_letter", formData.cover_letter || "");

//     if (resumeFile) {
//       fd.append("resume", resumeFile);
//     }

//     try {
//       const res = await fetch("http://127.0.0.1:8000/api/job-applications", {
//         method: "POST",
//         headers: {
//           "Authorization": token ? `Bearer ${token}` : "",
//           "Accept": "application/json"
//         },
//         body: fd,
//       });

//       const data = await res.json();

//       if (res.ok) {
//         alert("✅ Application submitted successfully!");
//         setFormData({ first_name: "", last_name: "", email: "", job_id: "", cover_letter: "" });
//         setResumeFile(null);
//       } else if (res.status === 401) {
//         alert("⚠️ Please login first to submit your application.");
//       } else {
//         let errorMsg = data.message || "Submission failed.";
//         if (data.errors) errorMsg = Object.values(data.errors).flat().join("\n");
//         alert(errorMsg);
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Network error. Please check your connection.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       {/* HERO SECTION */}
//       <section className="relative bg-black text-white overflow-hidden py-40">
//         <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-red-600/20 blur-[120px]" />
//         <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-700/10 blur-[100px]" />

//         <div className="relative max-w-5xl mx-auto px-6 text-center">
//           <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
//             Discover Inspiring Career <br />
//             <span className="text-[#B91C1C]">Opportunities</span>
//           </h1>
//           <p className="mt-6 text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
//             Find meaningful roles that align with your ambition and talent.
//           </p>
//         </div>
//       </section>

//       {/* RECRUITMENT PROCESS - unchanged */}
//       <section className="py-28 bg-[#f7f9fc]">
//         <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
//           <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden">
//             <img
//               src={recruitmentSteps[activeStep].img}
//               alt=""
//               className="w-full h-[350px] object-cover"
//             />
//             <div className="p-10">
//               <h3 className="text-2xl font-black text-slate-900 mb-4">
//                 {recruitmentSteps[activeStep].title}
//               </h3>
//               <p className="text-gray-600 text-lg leading-relaxed">
//                 {recruitmentSteps[activeStep].desc}
//               </p>
//             </div>
//           </div>

//           <div>
//             <h2 className="text-4xl md:text-5xl text-slate-900 font-black mb-12">
//               Our Hiring <br />
//               <span className="text-[#B91C1C]">Framework</span>
//             </h2>
//             <div className="space-y-4">
//               {recruitmentSteps.map((step, index) => (
//                 <button
//                   key={step.id}
//                   onClick={() => setActiveStep(index)}
//                   className={`w-full text-left px-8 py-6 rounded-2xl font-bold transition-all duration-300 flex items-center gap-6 ${
//                     activeStep === index
//                       ? "bg-[#0b1f3a] text-white shadow-xl translate-x-4"
//                       : "bg-white text-gray-400 border border-gray-100 hover:border-red-200"
//                   }`}
//                 >
//                   <span className="text-2xl opacity-30">0{step.id}</span>
//                   {step.title}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* JOB OPENINGS */}
//       <section id="job-openings-section" className="relative py-32 overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0b1f3a] to-[#1a0a0a]" />
//         <div className="relative max-w-7xl mx-auto px-6">
//           <div className="text-center max-w-2xl mx-auto mb-20 text-white">
//             <h2 className="text-5xl font-black mb-6">
//               Current <span className="text-[#B91C1C]">Opportunities</span>
//             </h2>
//             <p className="text-gray-400 text-lg">
//               Find a role that matches your skills and career aspirations.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
//             {jobs.map((job) => (
//               <div
//                 key={job.id}
//                 className="group relative rounded-[2rem] p-[1px] transition-all duration-500 hover:-translate-y-3"
//               >
//                 <div className="relative bg-white/5 backdrop-blur-xl rounded-[2rem] p-8 border border-white/10 h-full flex flex-col">
//                   <span className="inline-block mb-4 px-4 py-1 bg-red-500/10 text-red-400 rounded-full text-[10px] font-black tracking-widest uppercase border border-red-500/20">
//                     {job.type}
//                   </span>
//                   <h3 className="text-2xl font-bold mb-3 text-white transition group-hover:text-red-400">
//                     {job.title}
//                   </h3>
//                   <p className="text-gray-400 mb-8 text-sm leading-relaxed flex-grow">
//                     {job.description}
//                   </p>
//                   <div className="text-xs text-gray-500 space-y-2 mb-8">
//                     <p>📍 {job.location}</p>
//                     <p>💼 {job.experience}</p>
//                   </div>
//                   <button
//                     onClick={() => {
//                       setFormData({ ...formData, job_id: job.id });
//                       document.getElementById("application-form").scrollIntoView({ behavior: "smooth" });
//                     }}
//                     className="w-full py-4 rounded-xl font-bold bg-white text-black transition-all duration-300 hover:bg-red-500 hover:text-white"
//                   >
//                     Apply Now
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* APPLICATION FORM */}
//       <section id="application-form" className="py-24 bg-slate-50">
//         <div className="max-w-6xl mx-auto px-6">
//           <div className="bg-white rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] flex flex-col lg:flex-row border border-gray-100">
            
//             {/* Left Info */}
//             <div className="lg:w-1/3 bg-[#0b1f3a] p-12 md:p-16 text-white flex flex-col justify-between">
//               <div>
//                 <h2 className="text-4xl font-black mb-6 leading-tight">Apply Position</h2>
//                 <p className="text-gray-400 mb-8 leading-relaxed">
//                   Fill out the form and attach your CV. Our hiring team will get back to you shortly.
//                 </p>
//               </div>
//             </div>

//             {/* Form */}
//             <form onSubmit={handleSubmit} className="lg:w-2/3 p-12 md:p-16">
//               <div className="grid md:grid-cols-2 gap-8 mb-8">
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-black-400 tracking-widest mb-2">First Name</label>
//                   <input 
//                     type="text" 
//                     name="first_name" 
//                     value={formData.first_name} 
//                     onChange={handleInputChange} 
//                     className={`w-full border-b-2 py-3 outline-none font-bold transition-colors ${errors.first_name ? 'border-red-500' : 'border-gray-100 focus:border-red-600'}`} 
//                     placeholder="John" 
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-black-400 tracking-widest mb-2">Last Name</label>
//                   <input 
//                     type="text" 
//                     name="last_name" 
//                     value={formData.last_name} 
//                     onChange={handleInputChange} 
//                     className="w-full border-b-2 border-gray-100 focus:border-red-600 py-3 outline-none font-bold transition-colors" 
//                     placeholder="Doe" 
//                   />
//                 </div>
//               </div>

//               <div className="grid md:grid-cols-2 gap-8 mb-8">
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Email Address</label>
//                   <input 
//                     type="email" 
//                     name="email" 
//                     value={formData.email} 
//                     onChange={handleInputChange} 
//                     className={`w-full border-b-2 py-3 outline-none font-bold transition-colors ${errors.email ? 'border-red-500' : 'border-gray-100 focus:border-red-600'}`} 
//                     placeholder="john@example.com" 
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Target Position</label>
//                   <select 
//                     name="job_id" 
//                     value={formData.job_id} 
//                     onChange={handleInputChange} 
//                     className={`w-full border-b-2 py-3 bg-white outline-none font-bold transition-colors cursor-pointer ${errors.job_id ? 'border-red-500' : 'border-gray-100 focus:border-red-600'}`}
//                   >
//                     <option value="">Select a role</option>
//                     {jobs.map(j => (
//                       <option key={j.id} value={j.id}>{j.title}</option>
//                     ))}
//                   </select>
//                 </div>
//               </div>

//               <div className="mb-8">
//                 <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Cover Letter / Message</label>
//                 <textarea 
//                   name="cover_letter" 
//                   value={formData.cover_letter} 
//                   onChange={handleInputChange} 
//                   rows="3" 
//                   className="w-full border-b-2 border-gray-100 focus:border-red-600 py-3 outline-none font-bold transition-colors resize-none" 
//                   placeholder="Describe your experience..."
//                 ></textarea>
//               </div>

//               {/* Resume Section - Fixed with consistent red theme */}
//               <div className="mb-12">
//                 <label className="block text-[10px] font-black uppercase text-gray-400 tracking-widest mb-3">Resume / CV (PDF Only)</label>
//                 <div 
//                   onClick={() => resumeInputRef.current.click()}
//                   className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all hover:border-[#B91C1C] hover:bg-red-50 ${
//                     resumeFile ? 'border-green-600 bg-green-50' : 'border-gray-200'
//                   }`}
//                 >
//                   <input 
//                     type="file" 
//                     ref={resumeInputRef} 
//                     onChange={handleFileChange} 
//                     className="hidden" 
//                     accept=".pdf" 
//                   />
//                   <p className="text-sm font-semibold text-slate-700">
//                     {resumeFile ? `✅ ${resumeFile.name}` : "Click or drag your PDF resume here"}
//                   </p>
//                   <p className="text-xs text-gray-500 mt-1">Maximum 5MB • PDF format only</p>
//                 </div>
//                 {errors.resume_file && (
//                   <p className="text-red-600 text-[10px] mt-2 font-black uppercase">{errors.resume_file}</p>
//                 )}
//               </div>

//               <button 
//                 disabled={loading}
//                 className="w-full bg-[#B91C1C] hover:bg-black text-white font-black py-6 rounded-2xl transition-all duration-300 disabled:bg-gray-400"
//               >
//                 {loading ? "TRANSMITTING..." : "SUBMIT APPLICATION"}
//               </button>
//             </form>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default CareerPage;



import React, { useState, useEffect, useRef } from "react";

const CareerPage = () => {
  /* ================= RECRUITMENT STATE ================= */
  const [activeStep, setActiveStep] = useState(0);

  const recruitmentSteps = [
    {
      id: 1,
      title: "Application Submission",
      desc: "Submit your application through our online portal. Ensure your resume is updated and tailored to the role you’re applying for.",
      img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Initial Screening",
      desc: "Our recruitment team reviews applications to assess skills, experience, and alignment with the role requirements.",
      img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    },
    {
      id: 3,
      title: "First Interview",
      desc: "Qualified candidates are invited for an initial interview to discuss experience, expectations, and cultural fit.",
      img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
    },
    {
      id: 4,
      title: "Technical / Skill Assessment",
      desc: "Candidates may complete a technical or skill-based evaluation depending on the role.",
      img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
    },
    {
      id: 5,
      title: "Final Interview",
      desc: "Final discussions with leadership followed by offer evaluation and onboarding.",
      img: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c",
    },
  ];

  /* ================= DYNAMIC JOB OPENINGS ================= */
  const [jobs, setJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/job-openings")
      .then((res) => res.json())
      .then((data) => {
        setJobs(data.data || []);
        setLoadingJobs(false);
      })
      .catch(() => setLoadingJobs(false));
  }, []);

  /* ================= APPLICATION STATE ================= */
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    job_id: "",
    cover_letter: "",
  });

  const [errors, setErrors] = useState({});
  const [resumeFile, setResumeFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const resumeInputRef = useRef(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== "application/pdf") {
        setErrors({ ...errors, resume_file: "Only PDF files are allowed" });
        return;
      }
      setResumeFile(file);
      setErrors({ ...errors, resume_file: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.first_name.trim()) newErrors.first_name = "First name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.job_id) newErrors.job_id = "Please select a position";
    if (!resumeFile) newErrors.resume_file = "Resume file is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    const fd = new FormData();
    fd.append("name", `${formData.first_name} ${formData.last_name}`);
    fd.append("email", formData.email);
    fd.append("phone", "");
    fd.append("job_title", jobs.find(j => j.id === parseInt(formData.job_id))?.title || "");
    fd.append("cover_letter", formData.cover_letter || "");

    if (resumeFile) {
      fd.append("resume", resumeFile);
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/job-applications", {
        method: "POST",
        body: fd,
      });

      const data = await res.json();

      if (res.ok) {
        alert("Application submitted successfully!");
        setFormData({ first_name: "", last_name: "", email: "", job_id: "", cover_letter: "" });
        setResumeFile(null);
      } else {
        let errorMsg = data.message || "Validation failed. Please check all fields.";
        if (data.errors) {
          errorMsg = Object.values(data.errors).flat().join("\n");
        }
        alert(errorMsg);
      }
    } catch (err) {
      console.error("Submission error:", err);
      alert("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative bg-black text-white overflow-hidden py-40">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-red-600/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-700/10 blur-[100px]" />

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Discover Inspiring Career <br />
            <span className="text-[#B91C1C]">Opportunities</span>
          </h1>
          <p className="mt-6 text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Find meaningful roles that align with your ambition and talent.
          </p>
        </div>
      </section>

      {/* RECRUITMENT PROCESS */}
      <section className="py-28 bg-[#f7f9fc]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden">
            <div key={activeStep}>
              <img
                src={recruitmentSteps[activeStep].img}
                alt=""
                className="w-full h-[350px] object-cover"
              />
              <div className="p-10">
                <h3 className="text-2xl font-black text-slate-900 mb-4">{recruitmentSteps[activeStep].title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {recruitmentSteps[activeStep].desc}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl text-slate-900 font-black mb-12">
              Our Hiring <br />
              <span className="text-[#B91C1C]">Framework</span>
            </h2>
            <div className="space-y-4">
              {recruitmentSteps.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left px-8 py-6 rounded-2xl font-bold transition-all duration-300 flex items-center gap-6 ${
                    activeStep === index
                      ? "bg-[#0b1f3a] text-white shadow-xl translate-x-4"
                      : "bg-white text-gray-400 border border-gray-100 hover:border-red-200"
                  }`}
                >
                  <span className="text-2xl opacity-30">0{step.id}</span>
                  {step.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* JOB OPENINGS */}
      <section id="job-openings-section" className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0b1f3a] to-[#1a0a0a]" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20 text-white">
            <h2 className="text-5xl font-black mb-6">
              Current <span className="text-[#B91C1C]">Opportunities</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Find a role that matches your skills and career aspirations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="group relative rounded-[2rem] p-[1px] transition-all duration-500 hover:-translate-y-3"
              >
                <div className="relative bg-white/5 backdrop-blur-xl rounded-[2rem] p-8 border border-white/10 h-full flex flex-col">
                  <span className="inline-block mb-4 px-4 py-1 bg-red-500/10 text-red-400 rounded-full text-[10px] font-black tracking-widest uppercase border border-red-500/20">
                    {job.type}
                  </span>
                  <h3 className="text-2xl font-bold mb-3 text-white transition group-hover:text-red-400">
                    {job.title}
                  </h3>
                  <p className="text-gray-400 mb-8 text-sm leading-relaxed flex-grow">
                    {job.description}
                  </p>
                  <div className="text-xs text-gray-500 space-y-2 mb-8">
                    <p>📍 {job.location}</p>
                    <p>💼 {job.experience}</p>
                  </div>
                  <button
                    onClick={() => {
                      setFormData({ ...formData, job_id: job.id });
                      document.getElementById("application-form").scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full py-4 rounded-xl font-bold bg-white text-black transition-all duration-300 hover:bg-red-500 hover:text-white"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION FORM - Fixed Dark Text */}
      {/* ================= CLEAN PROFESSIONAL APPLICATION FORM ================= */}
<section id="application-form" className="py-20 bg-white">
  <div className="max-w-5xl mx-auto px-6">
    <div className="bg-white rounded-3xl border border-gray-200 shadow-lg overflow-hidden flex flex-col lg:flex-row">
      
      {/* ================= LEFT PANEL ================= */}
      <div className="lg:w-1/3 bg-[#0b1f3a] p-10 flex flex-col justify-between border-r border-gray-200">
        <div>
          <h2 className="text-2xl font-bold text-white mb-4 leading-tight">
            Apply for this role
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            Submit your details and resume. Our team will review your application shortly.
          </p>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-300 uppercase tracking-widest mb-1">
            Contact
          </p>
          <p className="text-sm font-medium text-gray-300">
            careers@hiregenyx.com
          </p>
        </div>
      </div>

      {/* ================= FORM ================= */}
      <form onSubmit={handleSubmit} className="lg:w-2/3 p-10 space-y-8">

        {/* Name */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="text-xs font-semibold text-black mb-1 block">
              First Name
            </label>
            <input
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={handleInputChange}
              className="w-full border-b border-gray-300 focus:border-red-600 py-2.5 text-sm text-gray-900 outline-none"
              placeholder="John"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-black mb-1 block">
              Last Name
            </label>
            <input
              type="text"
              name="last_name"
              value={formData.last_name}
              onChange={handleInputChange}
              className="w-full border-b border-gray-300 focus:border-red-600 py-2.5 text-sm text-gray-900 outline-none"
              placeholder="Doe"
            />
          </div>
        </div>

        {/* Email + Position */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="text-xs font-semibold text-black  mb-1 block">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full border-b border-gray-300 focus:border-red-600 py-2.5 text-sm text-gray-900 outline-none"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-black  mb-1 block">
              Position
            </label>
            <select
              name="job_id"
              value={formData.job_id}
              onChange={handleInputChange}
              className="w-full border-b border-gray-300 focus:border-red-600 py-2.5 text-sm text-gray-900 outline-none bg-transparent"
            >
              <option value="">Select role</option>
              {jobs.map(j => (
                <option key={j.id} value={j.id}>{j.title}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Cover Letter */}
        <div>
          <label className="text-xs font-semibold text-black  mb-2 block">
            Cover Letter
          </label>
          <textarea
            name="cover_letter"
            value={formData.cover_letter}
            onChange={handleInputChange}
            rows="4"
            className="w-full border border-gray-300 focus:border-red-600 rounded-xl p-3 text-sm text-gray-900 outline-none resize-none"
            placeholder="Briefly describe your experience..."
          ></textarea>
        </div>

        {/* Resume Upload */}
        <div>
          <label className="text-xs font-semibold text-black  mb-2 block">
            Resume (PDF)
          </label>

          <div
            onClick={() => resumeInputRef.current.click()}
            className={`border rounded-xl p-6 text-center cursor-pointer transition ${
              resumeFile
                ? "border-green-500 bg-green-50"
                : "border-gray-300 hover:border-red-500 hover:bg-red-50"
            }`}
          >
            <input
              type="file"
              ref={resumeInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept=".pdf"
            />

            <p className="text-sm font-medium text-gray-700">
              {resumeFile
                ? `✓ ${resumeFile.name}`
                : "Click to upload resume"}
            </p>

            <p className="text-xs text-gray-400 mt-1">
              PDF • Max 5MB
            </p>
          </div>

          {errors.resume_file && (
            <p className="text-red-500 text-xs mt-2">
              {errors.resume_file}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          disabled={loading}
          className="w-full py-3 rounded-lg text-sm font-semibold bg-red-600 hover:bg-black text-white transition"
        >
          {loading ? "Submitting..." : "Submit Application"}
        </button>

      </form>
    </div>
  </div>
</section>
    </>
  );
};

export default CareerPage;