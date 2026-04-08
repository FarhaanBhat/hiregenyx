// // // src/components/Navbar.jsx
// // import React, { useState } from 'react';
// // import {
// //   Menu,
// //   X,
// //   ChevronDown,
// //   Mail,
// //   Phone,
// //   Linkedin,
// //   Instagram
// // } from 'lucide-react';

// // const Navbar = () => {
// //   const [isOpen, setIsOpen] = useState(false);
// //   const [activeDropdown, setActiveDropdown] = useState(null);

// //   const toggleMobileMenu = () => setIsOpen(!isOpen);

// //   const toggleDropdown = (menu) => {
// //     setActiveDropdown(activeDropdown === menu ? null : menu);
// //   };

// //   return (
// //     <>
// //       {/* Top Contact Bar */}
// //       <div className="bg-gray-950 text-gray-300 text-sm py-2.5 border-b border-gray-800">
// //         <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3">
// //           <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-8">
// //             <a
// //               href="mailto:info@hiregenyx.com"
// //               className="flex items-center gap-2 hover:text-red-500 transition-colors"
// //             >
// //               <Mail size={16} /> info@hiregenyx.com
// //             </a>
// //             <a
// //               href="tel:+13022311622"
// //               className="flex items-center gap-2 hover:text-red-500 transition-colors"
// //             >
// //               <Phone size={16} /> +1 302-231-1622 (USA)
// //             </a>
// //             <a
// //               href="tel:+917780984005"
// //               className="flex items-center gap-2 hover:text-red-500 transition-colors"
// //             >
// //               <Phone size={16} /> +91 77809 84005 (India)
// //             </a>
// //           </div>

// //           <div className="flex items-center gap-6">
// //             <a href="#" className="hover:text-red-500 transition-colors">
// //               <Linkedin size={18} />
// //             </a>
// //             <a href="#" className="hover:text-red-500 transition-colors">
// //               <Instagram size={18} />
// //             </a>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Main Navbar */}
// //       <header className="bg-black text-white sticky top-0 z-50 shadow-lg">
// //         <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
// //           <div className="flex justify-between items-center h-20">
// //             {/* Logo */}
// //             <a href="/" className="flex items-center">
// //               {/* Replace with your actual logo */}
// //               <div className="text-2xl font-bold tracking-tight">
// //                 <span className="text-red-600">Hire</span>genyx
// //               </div>
// //               {/* Or use image: */}
// //               {/* <img src="/logo.png" alt="Hiregenyx" className="h-10 w-auto" /> */}
// //             </a>

// //             {/* Desktop Navigation */}
// //             <nav className="hidden lg:flex items-center gap-10">
// //               <a href="/" className="font-medium hover:text-red-500 transition-colors">
// //                 Home
// //               </a>

// //               {/* About Us Dropdown */}
// //               <div className="relative group">
// //                 <button className="flex items-center gap-1.5 font-medium hover:text-red-500 transition-colors">
// //                   About Us
// //                   <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
// //                 </button>
// //                 <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none group-hover:pointer-events-auto">
// //                   <div className="bg-gray-900 rounded-lg shadow-2xl py-3 min-w-[200px] border border-gray-800">
// //                     <a href="/about" className="block px-6 py-2.5 text-gray-300 hover:bg-gray-800 hover:text-red-400 transition-colors">
// //                       Who We Are
// //                     </a>
// //                     <a href="/leadership" className="block px-6 py-2.5 text-gray-300 hover:bg-gray-800 hover:text-red-400 transition-colors">
// //                       Leadership
// //                     </a>
// //                     <a href="/why-us" className="block px-6 py-2.5 text-gray-300 hover:bg-gray-800 hover:text-red-400 transition-colors">
// //                       Why Choose Us
// //                     </a>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Services Dropdown */}
// //               <div className="relative group">
// //                 <button className="flex items-center gap-1.5 font-medium hover:text-red-500 transition-colors">
// //                   Services
// //                   <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
// //                 </button>
// //                 <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none group-hover:pointer-events-auto">
// //                   <div className="bg-gray-900 rounded-lg shadow-2xl py-3 min-w-[240px] border border-gray-800">
// //                     <a href="/services" className="block px-6 py-2.5 text-gray-300 hover:bg-gray-800 hover:text-red-400 transition-colors">
// //                       All Services
// //                     </a>
// //                     <a href="/staff-augmentation" className="block px-6 py-2.5 text-gray-300 hover:bg-gray-800 hover:text-red-400 transition-colors">
// //                       Staff Augmentation
// //                     </a>
// //                     <a href="/rpo" className="block px-6 py-2.5 text-gray-300 hover:bg-gray-800 hover:text-red-400 transition-colors">
// //                       RPO
// //                     </a>
// //                     <a href="/proposal-development" className="block px-6 py-2.5 text-gray-300 hover:bg-gray-800 hover:text-red-400 transition-colors">
// //                       Proposal Development
// //                     </a>
// //                   </div>
// //                 </div>
// //               </div>

// //               <a href="/career" className="font-medium hover:text-red-500 transition-colors">
// //                 Career
// //               </a>

// //               <a
// //                 href="/contact"
// //                 className="bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
// //               >
// //                 Contact Us
// //               </a>
// //             </nav>

// //             {/* Mobile Hamburger Button */}
// //             <button
// //               className="lg:hidden text-white focus:outline-none"
// //               onClick={toggleMobileMenu}
// //               aria-label="Toggle menu"
// //             >
// //               {isOpen ? <X size={32} /> : <Menu size={32} />}
// //             </button>
// //           </div>
// //         </div>

// //         {/* Mobile Menu */}
// //         <div
// //           className={`lg:hidden bg-black border-t border-gray-800 overflow-hidden transition-all duration-300 ${
// //             isOpen ? 'max-h-screen py-6' : 'max-h-0'
// //           }`}
// //         >
// //           <div className="px-5 flex flex-col gap-5 text-lg">
// //             <a href="/" className="hover:text-red-500 transition-colors" onClick={toggleMobileMenu}>
// //               Home
// //             </a>

// //             {/* Mobile About Us */}
// //             <div>
// //               <button
// //                 className="w-full text-left flex justify-between items-center hover:text-red-500 transition-colors"
// //                 onClick={() => toggleDropdown('about')}
// //               >
// //                 About Us
// //                 <ChevronDown
// //                   size={22}
// //                   className={`transition-transform ${activeDropdown === 'about' ? 'rotate-180' : ''}`}
// //                 />
// //               </button>
// //               <div
// //                 className={`overflow-hidden transition-all duration-300 ${
// //                   activeDropdown === 'about' ? 'max-h-60 mt-3' : 'max-h-0'
// //                 }`}
// //               >
// //                 <div className="pl-6 flex flex-col gap-4 text-base text-gray-300">
// //                   <a href="/about" onClick={toggleMobileMenu}>Who We Are</a>
// //                   <a href="/leadership" onClick={toggleMobileMenu}>Leadership</a>
// //                   <a href="/why-us" onClick={toggleMobileMenu}>Why Choose Us</a>
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Mobile Services */}
// //             <div>
// //               <button
// //                 className="w-full text-left flex justify-between items-center hover:text-red-500 transition-colors"
// //                 onClick={() => toggleDropdown('services')}
// //               >
// //                 Services
// //                 <ChevronDown
// //                   size={22}
// //                   className={`transition-transform ${activeDropdown === 'services' ? 'rotate-180' : ''}`}
// //                 />
// //               </button>
// //               <div
// //                 className={`overflow-hidden transition-all duration-300 ${
// //                   activeDropdown === 'services' ? 'max-h-72 mt-3' : 'max-h-0'
// //                 }`}
// //               >
// //                 <div className="pl-6 flex flex-col gap-4 text-base text-gray-300">
// //                   <a href="/services" onClick={toggleMobileMenu}>All Services</a>
// //                   <a href="/staff-augmentation" onClick={toggleMobileMenu}>Staff Augmentation</a>
// //                   <a href="/rpo" onClick={toggleMobileMenu}>RPO</a>
// //                   <a href="/proposal-development" onClick={toggleMobileMenu}>Proposal Development</a>
// //                 </div>
// //               </div>
// //             </div>

// //             <a href="/career" className="hover:text-red-500 transition-colors" onClick={toggleMobileMenu}>
// //               Career
// //             </a>

// //             <a
// //               href="/contact"
// //               className="bg-red-600 hover:bg-red-700 text-white px-6 py-4 rounded-full font-semibold text-center transition-all mt-4"
// //               onClick={toggleMobileMenu}
// //             >
// //               Contact Us
// //             </a>
// //           </div>
// //         </div>
// //       </header>
// //     </>
// //   );
// // };

// // export default Navbar;

// // src/components/Navbar.jsx
// // 


// // import React, { useState, useEffect } from 'react';
// // import { Link, useLocation } from 'react-router-dom';
// // import { Menu, X } from 'lucide-react';
// // // import { Button } from '@/components/ui/button';

// // export const Navbar = () => {
// //   const [isScrolled, setIsScrolled] = useState(false);
// //   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
// //   const location = useLocation();

// //   useEffect(() => {
// //     const handleScroll = () => {
// //       setIsScrolled(window.scrollY > 20);
// //     };
// //     window.addEventListener('scroll', handleScroll);
// //     return () => window.removeEventListener('scroll', handleScroll);
// //   }, []);

// //   const navLinks = [
// //     { name: 'Home', path: '/' },
// //     { name: 'About Us', path: '/about' },
// //     { name: 'Services', path: '/services' },
// //     { name: 'Careers', path: '/careers' },
// //     { name: 'Contact', path: '/contact' },
// //   ];

// //   return (
// //     <nav
// //       data-testid="main-navbar"
// //       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
// //         isScrolled
// //           ? 'backdrop-blur-xl bg-white/80 border-b border-slate-200 shadow-sm'
// //           : 'bg-transparent'
// //       }`}
// //     >
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="flex justify-between items-center h-20">
// //           {/* Logo */}
// //           <Link to="/" data-testid="nav-logo-link" className="flex items-center">
// //             <span className="text-2xl font-manrope font-bold text-primary">
// //               HireGenyx
// //             </span>
// //           </Link>

// //           {/* Desktop Navigation */}
// //           <div className="hidden md:flex items-center space-x-8">
// //             {navLinks.map((link) => (
// //               <Link
// //                 key={link.path}
// //                 to={link.path}
// //                 data-testid={`nav-${link.name.toLowerCase().replace(' ', '-')}-link`}
// //                 className={`font-inter font-medium transition-colors duration-200 ${
// //                   location.pathname === link.path
// //                     ? 'text-accent'
// //                     : 'text-foreground hover:text-accent'
// //                 }`}
// //               >
// //                 {link.name}
// //               </Link>
// //             ))}
// //             <Link to="/contact">
// //               <Button
// //                 data-testid="nav-cta-button"
// //                 className="bg-accent hover:bg-accent/90 text-white font-medium rounded-md px-6"
// //               >
// //                 Get Started
// //               </Button>
// //             </Link>
// //           </div>

// //           {/* Mobile Menu Button */}
// //           <button
// //             data-testid="mobile-menu-button"
// //             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
// //             className="md:hidden p-2 text-foreground hover:text-accent transition-colors"
// //           >
// //             {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
// //           </button>
// //         </div>
// //       </div>

// //       {/* Mobile Menu */}
// //       {isMobileMenuOpen && (
// //         <div
// //           data-testid="mobile-menu"
// //           className="md:hidden backdrop-blur-xl bg-white/95 border-t border-slate-200"
// //         >
// //           <div className="px-4 py-6 space-y-4">
// //             {navLinks.map((link) => (
// //               <Link
// //                 key={link.path}
// //                 to={link.path}
// //                 data-testid={`mobile-nav-${link.name.toLowerCase().replace(' ', '-')}-link`}
// //                 onClick={() => setIsMobileMenuOpen(false)}
// //                 className={`block py-2 font-inter font-medium transition-colors ${
// //                   location.pathname === link.path
// //                     ? 'text-accent'
// //                     : 'text-foreground hover:text-accent'
// //                 }`}
// //               >
// //                 {link.name}
// //               </Link>
// //             ))}
// //             <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
// //               <Button
// //                 data-testid="mobile-nav-cta-button"
// //                 className="w-full bg-accent hover:bg-accent/90 text-white font-medium rounded-md"
// //               >
// //                 Get Started
// //               </Button>
// //             </Link>
// //           </div>
// //         </div>
// //       )}
// //     </nav>
// //   );
// // };


// // src/components/Navbar.jsx
// // import React, { useState } from 'react';
// // import { Menu, X, ChevronDown } from 'lucide-react';

// // export default function Navbar() {
// //   const [mobileOpen, setMobileOpen] = useState(false);
// //   const [activeDropdown, setActiveDropdown] = useState(null);

// //   return (
// //     <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="flex justify-between items-center h-20">
// //           {/* Logo */}
// //           <div className="flex-shrink-0">
// //             <a href="/" className="flex items-center">
// //               {/* Replace with your real logo */}
// //               <div className="text-3xl font-bold tracking-tight">
// //                 <span className="text-red-600">Hire</span>
// //                 <span className="text-gray-900">genyx</span>
// //               </div>
// //               {/* Or image logo:
// //               <img src="/logo.png" alt="Hiregenyx" className="h-10 w-auto" />
// //               */}
// //             </a>
// //           </div>

// //           {/* Desktop Navigation */}
// //           <nav className="hidden lg:flex items-center space-x-10">
// //             <a
// //               href="/"
// //               className="text-gray-800 font-medium hover:text-red-600 transition-colors relative group"
// //             >
// //               Home
// //               <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-red-600 group-hover:w-full transition-all duration-300"></span>
// //             </a>

// //             {/* Services dropdown */}
// //             <div className="relative group">
// //               <button className="flex items-center gap-1 text-gray-800 font-medium hover:text-red-600 transition-colors">
// //                 Services
// //                 <ChevronDown size={16} className="transition-transform group-hover:rotate-180 duration-200" />
// //               </button>

// //               <div className="absolute left-0 top-full pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none group-hover:pointer-events-auto">
// //                 <div className="bg-white shadow-xl rounded-lg border border-gray-200 py-3 min-w-[220px]">
// //                   <a href="/services" className="block px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-red-600">
// //                     All Services
// //                   </a>
// //                   <a href="/staff-augmentation" className="block px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-red-600">
// //                     Staff Augmentation
// //                   </a>
// //                   <a href="/rpo" className="block px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-red-600">
// //                     RPO
// //                   </a>
// //                   <a href="/proposal-development" className="block px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-red-600">
// //                     Proposal Development
// //                   </a>
// //                 </div>
// //               </div>
// //             </div>

// //             {/* About dropdown */}
// //             <div className="relative group">
// //               <button className="flex items-center gap-1 text-gray-800 font-medium hover:text-red-600 transition-colors">
// //                 About Us
// //                 <ChevronDown size={16} className="transition-transform group-hover:rotate-180 duration-200" />
// //               </button>

// //               <div className="absolute left-0 top-full pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none group-hover:pointer-events-auto">
// //                 <div className="bg-white shadow-xl rounded-lg border border-gray-200 py-3 min-w-[220px]">
// //                   <a href="/about" className="block px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-red-600">
// //                     Who We Are
// //                   </a>
// //                   <a href="/team" className="block px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-red-600">
// //                     Our Team
// //                   </a>
// //                   <a href="/values" className="block px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-red-600">
// //                     Our Values
// //                   </a>
// //                 </div>
// //               </div>
// //             </div>

// //             <a
// //               href="/career"
// //               className="text-gray-800 font-medium hover:text-red-600 transition-colors relative group"
// //             >
// //               Career
// //               <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-red-600 group-hover:w-full transition-all duration-300"></span>
// //             </a>

// //             {/* Primary CTA button – red instead of blue */}
// //             <a
// //               href="/contact"
// //               className="inline-flex items-center px-8 py-3 text-base font-semibold text-white bg-red-600 hover:bg-red-700 rounded-full shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
// //             >
// //               Contact Us
// //             </a>
// //           </nav>

// //           {/* Mobile Hamburger */}
// //           <button
// //             className="lg:hidden text-gray-800 focus:outline-none"
// //             onClick={() => setMobileOpen(!mobileOpen)}
// //             aria-label={mobileOpen ? "Close menu" : "Open menu"}
// //           >
// //             {mobileOpen ? <X size={32} /> : <Menu size={32} />}
// //           </button>
// //         </div>
// //       </div>

// //       {/* Mobile Menu */}
// //       {mobileOpen && (
// //         <div className="lg:hidden bg-white border-t border-gray-200">
// //           <div className="px-6 py-8 flex flex-col gap-6 text-lg font-medium">
// //             <a href="/" onClick={() => setMobileOpen(false)}>Home</a>

// //             <div>
// //               <button
// //                 className="w-full text-left flex justify-between items-center"
// //                 onClick={() => setActiveDropdown(activeDropdown === 'services' ? null : 'services')}
// //               >
// //                 Services
// //                 <ChevronDown size={20} className={`transition-transform ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
// //               </button>
// //               {activeDropdown === 'services' && (
// //                 <div className="mt-4 pl-6 space-y-4 text-base">
// //                   <a href="/services" onClick={() => setMobileOpen(false)}>All Services</a>
// //                   <a href="/staff-augmentation" onClick={() => setMobileOpen(false)}>Staff Augmentation</a>
// //                   <a href="/rpo" onClick={() => setMobileOpen(false)}>RPO</a>
// //                   <a href="/proposal-development" onClick={() => setMobileOpen(false)}>Proposal Development</a>
// //                 </div>
// //               )}
// //             </div>

// //             <div>
// //               <button
// //                 className="w-full text-left flex justify-between items-center"
// //                 onClick={() => setActiveDropdown(activeDropdown === 'about' ? null : 'about')}
// //               >
// //                 About Us
// //                 <ChevronDown size={20} className={`transition-transform ${activeDropdown === 'about' ? 'rotate-180' : ''}`} />
// //               </button>
// //               {activeDropdown === 'about' && (
// //                 <div className="mt-4 pl-6 space-y-4 text-base">
// //                   <a href="/about" onClick={() => setMobileOpen(false)}>Who We Are</a>
// //                   <a href="/team" onClick={() => setMobileOpen(false)}>Our Team</a>
// //                   <a href="/values" onClick={() => setMobileOpen(false)}>Our Values</a>
// //                 </div>
// //               )}
// //             </div>

// //             <a href="/career" onClick={() => setMobileOpen(false)}>Career</a>

// //             <a
// //               href="/contact"
// //               className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full text-center font-semibold transition-colors"
// //               onClick={() => setMobileOpen(false)}
// //             >
// //               Contact Us
// //             </a>
// //           </div>
// //         </div>
// //       )}
// //     </header>
// //   );
// // }

// // src/components/layout/Navbar.jsx

// // import { useState, useEffect } from 'react';
// // import { motion } from 'framer-motion';
// // import { Menu, X } from 'lucide-react';

// // const navLinks = [
// //   { name: 'Home', href: '#' },
// //   { name: 'About Us', href: '#about' },
// //   { name: 'Services', href: '#services' },
// //   { name: 'Career', href: '#career' },
// // ];

// // export default function Navbar() {
// //   const [scrolled, setScrolled] = useState(false);
// //   const [mobileOpen, setMobileOpen] = useState(false);

// //   useEffect(() => {
// //     const handleScroll = () => {
// //       setScrolled(window.scrollY > 30);
// //     };
// //     window.addEventListener('scroll', handleScroll);
// //     return () => window.removeEventListener('scroll', handleScroll);
// //   }, []);

// //   return (
// //     <>
// //       <motion.nav
// //         initial={{ y: -100 }}
// //         animate={{ y: 0 }}
// //         transition={{ duration: 0.5 }}
// //         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
// //           scrolled
// //             ? 'bg-black/85 backdrop-blur-lg border-b border-red-900/50 shadow-lg'
// //             : 'bg-transparent'
// //         }`}
// //       >
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="flex items-center justify-between h-16 sm:h-20">

// //             {/* Logo */}
// //             <a href="#" className="flex items-center gap-3">
// //               <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-red-700 to-red-500 flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-md">
// //                 HG
// //               </div>
// //               <span className="text-xl sm:text-2xl font-bold text-white">
// //                 Hire<span className="text-red-500">Genyx</span>
// //               </span>
// //             </a>

// //             {/* Desktop links */}
// //             <div className="hidden md:flex items-center gap-8 lg:gap-10">
// //               {navLinks.map((link) => (
// //                 <a
// //                   key={link.name}
// //                   href={link.href}
// //                   className="text-gray-200 hover:text-white text-base lg:text-lg font-medium transition-colors relative group"
// //                 >
// //                   {link.name}
// //                   <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full rounded-full"></span>
// //                 </a>
// //               ))}
// //             </div>

// //             {/* Desktop button */}
// //             <div className="hidden md:block">
// //               <a
// //                 href="#contact"
// //                 className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-red-800/50 text-base"
// //               >
// //                 Contact Us
// //               </a>
// //             </div>

// //             {/* Mobile hamburger */}
// //             <button
// //               className="md:hidden text-white focus:outline-none"
// //               onClick={() => setMobileOpen(!mobileOpen)}
// //             >
// //               {mobileOpen ? (
// //                 <X className="h-8 w-8" />
// //               ) : (
// //                 <Menu className="h-8 w-8" />
// //               )}
// //             </button>

// //           </div>
// //         </div>
// //       </motion.nav>

// //       {/* Mobile menu - simple dropdown style */}
// //       {mobileOpen && (
// //         <motion.div
// //           initial={{ opacity: 0, y: -20 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           exit={{ opacity: 0, y: -20 }}
// //           className="md:hidden fixed top-16 sm:top-20 left-0 right-0 bg-black/95 border-b border-red-900/50 z-40"
// //         >
// //           <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-5">
// //             {navLinks.map((link) => (
// //               <a
// //                 key={link.name}
// //                 href={link.href}
// //                 className="text-gray-200 hover:text-red-400 text-lg font-medium transition-colors"
// //                 onClick={() => setMobileOpen(false)}
// //               >
// //                 {link.name}
// //               </a>
// //             ))}
// //             <a
// //               href="#contact"
// //               className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-4 rounded-lg text-center transition-all mt-4"
// //               onClick={() => setMobileOpen(false)}
// //             >
// //               Contact Us
// //             </a>
// //           </div>
// //         </motion.div>
// //       )}
// //     </>
// //   );
// // }



// import { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Menu, X, ChevronDown } from 'lucide-react';

// const navLinks = [
//   { name: 'Home', href: '#' },
//   { name: 'About Us', href: '#about' },
//   { name: 'Career', href: '#career' },
// ];

// const servicesLinks = [
//   { name: 'Technology Consulting', href: '#services-tech' },
//   { name: 'Proposal Development', href: '#services-proposal' },
//   { name: 'Staff Augmentation', href: '#services-staff' },
//   { name: 'RPO', href: '#services-rpo' },
// ];

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [servicesOpen, setServicesOpen] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 30);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <>
//       <motion.nav
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         transition={{ duration: 0.5 }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//           scrolled
//             ? 'bg-black/60 backdrop-blur-xl border-b border-white/10 shadow-lg'
//             : 'bg-black/20 backdrop-blur-md'
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16 sm:h-20">

//             {/* Logo */}
//             <a href="#" className="flex items-center gap-3">
//               <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-red-600 to-red-500 flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-lg">
//                 HG
//               </div>
//               <span className="text-xl sm:text-2xl font-bold text-white">
//                 Hire<span className="text-red-500">Genyx</span>
//               </span>
//             </a>

//             {/* Desktop links */}
//             <div className="hidden md:flex items-center gap-8 lg:gap-10 relative">
//               {navLinks.map((link) => (
//                 <a
//                   key={link.name}
//                   href={link.href}
//                   className="text-gray-200 hover:text-white text-base lg:text-lg font-medium transition-colors relative group"
//                 >
//                   {link.name}
//                   <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full rounded-full"></span>
//                 </a>
//               ))}

//               {/* Services Dropdown */}
//               <div className="relative">
//                 <button
//                   onMouseEnter={() => setServicesOpen(true)}
//                   onMouseLeave={() => setServicesOpen(false)}
//                   className="flex items-center gap-1 text-gray-200 hover:text-white text-base lg:text-lg font-medium transition-colors"
//                 >
//                   Services
//                   <ChevronDown className="w-4 h-4" />
//                 </button>

//                 <AnimatePresence>
//                   {servicesOpen && (
//                     <motion.div
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: 10 }}
//                       transition={{ duration: 0.2 }}
//                       onMouseEnter={() => setServicesOpen(true)}
//                       onMouseLeave={() => setServicesOpen(false)}
//                       className="absolute top-full mt-3 w-56 rounded-xl bg-black/70 backdrop-blur-xl border border-white/10 shadow-xl overflow-hidden"
//                     >
//                       {servicesLinks.map((item) => (
//                         <a
//                           key={item.name}
//                           href={item.href}
//                           className="block px-5 py-3 text-sm text-gray-200 hover:bg-red-600/20 hover:text-white transition-colors"
//                         >
//                           {item.name}
//                         </a>
//                       ))}
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//             </div>

//             {/* Desktop button */}
//             <div className="hidden md:block">
//               <a
//                 href="#contact"
//                 className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-red-800/50 text-base"
//               >
//                 Contact Us
//               </a>
//             </div>

//             {/* Mobile hamburger */}
//             <button
//               className="md:hidden text-white focus:outline-none"
//               onClick={() => setMobileOpen(!mobileOpen)}
//             >
//               {mobileOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
//             </button>

//           </div>
//         </div>
//       </motion.nav>

//       {/* Mobile menu */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             className="md:hidden fixed top-16 sm:top-20 left-0 right-0 bg-black/80 backdrop-blur-xl border-b border-white/10 z-40"
//           >
//             <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-5">
//               {navLinks.map((link) => (
//                 <a
//                   key={link.name}
//                   href={link.href}
//                   className="text-gray-200 hover:text-red-400 text-lg font-medium transition-colors"
//                   onClick={() => setMobileOpen(false)}
//                 >
//                   {link.name}
//                 </a>
//               ))}

//               {/* Mobile Services */}
//               <div>
//                 <button
//                   onClick={() => setServicesOpen(!servicesOpen)}
//                   className="flex items-center justify-between w-full text-gray-200 text-lg font-medium"
//                 >
//                   Services
//                   <ChevronDown className={`w-5 h-5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
//                 </button>
//                 {servicesOpen && (
//                   <div className="mt-3 ml-3 flex flex-col gap-3">
//                     {servicesLinks.map((item) => (
//                       <a
//                         key={item.name}
//                         href={item.href}
//                         className="text-gray-300 hover:text-red-400 transition-colors"
//                         onClick={() => setMobileOpen(false)}
//                       >
//                         {item.name}
//                       </a>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               <a
//                 href="#contact"
//                 className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-4 rounded-lg text-center transition-all mt-4"
//                 onClick={() => setMobileOpen(false)}
//               >
//                 Contact Us
//               </a>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }
// src/components/layout/Navbar.jsx
// import { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Menu, X, ChevronDown, Mail, Phone, Linkedin, Instagram } from 'lucide-react';
// import { Link, useLocation } from 'react-router-dom'; // ← Added for routing

// const navLinks = [
//   { name: 'Home', path: '/' },
//   { name: 'About Us', path: '/about' },
//   { name: 'Career', path: '/career' },
// ];

// const servicesLinks = [
//   { name: 'Technology Consulting', path: '/services/technology-consulting' },
//   { name: 'Proposal Development', path: '/services/proposal-development' },
//   { name: 'Permanent Staffing', path: '/services/permanent-staffing' },
//   { name: 'Global Recruitment', path: '/services/global-recruitment' },
//   { name: 'Staff Augmentation', path: '/services/staff-augmentation' },
//   { name: 'Recruitment Process Outsourcing (RPO)', path: '/services/rpo' },
// ];

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [servicesOpen, setServicesOpen] = useState(false);
//   const location = useLocation();

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Close mobile menu when navigating to a new page
//   useEffect(() => {
//     setMobileOpen(false);
//     setServicesOpen(false);
//   }, [location.pathname]);

//   return (
//     <>
//       {/* Top Contact Bar */}
//       {/* <div className="bg-gray-950 text-gray-300 text-sm py-2.5 border-b border-gray-800">
//         <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3">
//           <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-8">
//             <a
//               href="mailto:info@hiregenyx.com"
//               className="flex items-center gap-2 hover:text-red-500 transition-colors"
//             >
//               <Mail size={16} /> info@hiregenyx.com
//             </a>
//             <a
//               href="tel:+13022311622"
//               className="flex items-center gap-2 hover:text-red-500 transition-colors"
//             >
//               <Phone size={16} /> +1 302-231-1622 (USA)
//             </a>
//             <a
//               href="tel:+917780984005"
//               className="flex items-center gap-2 hover:text-red-500 transition-colors"
//             >
//               <Phone size={16} /> +91 77809 84005 (India)
//             </a>
//           </div>

//           <div className="flex items-center gap-6">
//             <a href="#" className="hover:text-red-500 transition-colors">
//               <Linkedin size={18} />
//             </a>
//             <a href="#" className="hover:text-red-500 transition-colors">
//               <Instagram size={18} />
//             </a>
//           </div>
//         </div>
//       </div> */}

//       {/* Main Navbar */}
//       <motion.nav
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         transition={{ duration: 0.6, ease: 'easeOut' }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
//           scrolled
//             ? 'bg-black/75 backdrop-blur-xl border-b border-red-900/40 shadow-xl shadow-red-950/30'
//             : 'bg-transparent'
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16 sm:h-20">

//             {/* Logo - now uses Link */}
//             <Link to="/" className="flex items-center gap-3 group">
//               <div className="relative">
//                 <div className="absolute -inset-1.5 rounded-full bg-red-600/30 blur-xl group-hover:bg-red-500/50 transition-all duration-500" />
//                 <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-red-700 to-red-500 flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-md">
//                   HG
//                 </div>
//               </div>
//               <span className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
//                 Hire<span className="text-red-500">Genyx</span>
//               </span>
//             </Link>

//             {/* Desktop Navigation */}
//             <nav className="hidden lg:flex items-center gap-10">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.path}
//                   to={link.path}
//                   className={`relative font-medium transition-colors ${
//                     location.pathname === link.path
//                       ? 'text-red-500'
//                       : 'text-gray-200 hover:text-white'
//                   }`}
//                 >
//                   {link.name}
//                   <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full rounded-full"></span>
//                 </Link>
//               ))}

//               {/* Services Dropdown */}
//               <div className="relative group">
//                 <button
//                   onMouseEnter={() => setServicesOpen(true)}
//                   onMouseLeave={() => setServicesOpen(false)}
//                   className={`flex items-center gap-1.5 font-medium transition-colors ${
//                     location.pathname.startsWith('/services')
//                       ? 'text-red-500'
//                       : 'text-gray-200 hover:text-white'
//                   }`}
//                 >
//                   Services
//                   <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180 duration-200" />
//                 </button>

//                 <AnimatePresence>
//                   {servicesOpen && (
//                     <motion.div
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: 10 }}
//                       transition={{ duration: 0.2 }}
//                       onMouseEnter={() => setServicesOpen(true)}
//                       onMouseLeave={() => setServicesOpen(false)}
//                       className="absolute top-full left-0 mt-3 w-64 bg-black/90 backdrop-blur-xl rounded-xl border border-red-900/40 shadow-2xl shadow-red-950/30 overflow-hidden z-50"
//                     >
//                       {servicesLinks.map((item) => (
//                         <Link
//                           key={item.path}
//                           to={item.path}
//                           className="block px-5 py-3 text-gray-200 hover:bg-red-900/50 hover:text-white transition-colors text-sm"
//                         >
//                           {item.name}
//                         </Link>
//                       ))}
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//             </nav>

//             {/* Desktop CTA */}
//             <div className="hidden lg:block">
//               <motion.a
//                 href="/contact"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.97 }}
//                 className="bg-red-600 hover:bg-red-700 text-white font-semibold px-7 py-3 rounded-full shadow-lg shadow-red-900/30 hover:shadow-red-800/50 transition-all duration-300"
//               >
//                 Contact Us
//               </motion.a>
//             </div>

//             {/* Mobile Hamburger */}
//             <button
//               className="lg:hidden text-white focus:outline-none"
//               onClick={() => setMobileOpen(!mobileOpen)}
//             >
//               {mobileOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
//             </button>
//           </div>
//         </div>
//       </motion.nav>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: 'auto' }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.4 }}
//             className="lg:hidden fixed top-[4.5rem] sm:top-20 left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-red-900/50 shadow-2xl z-40 overflow-y-auto max-h-[calc(100vh-4.5rem)]"
//           >
//             <div className="max-w-7xl mx-auto px-5 py-8 flex flex-col gap-6 text-lg font-medium">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.path}
//                   to={link.path}
//                   className={`hover:text-red-400 transition-colors ${
//                     location.pathname === link.path ? 'text-red-500' : ''
//                   }`}
//                   onClick={() => setMobileOpen(false)}
//                 >
//                   {link.name}
//                 </Link>
//               ))}

//               {/* Mobile Services Dropdown */}
//               <div>
//                 <button
//                   onClick={() => setServicesOpen(!servicesOpen)}
//                   className="w-full text-left flex justify-between items-center hover:text-red-400 transition-colors"
//                 >
//                   Services
//                   <ChevronDown
//                     className={`w-6 h-6 transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
//                   />
//                 </button>

//                 <AnimatePresence>
//                   {servicesOpen && (
//                     <motion.div
//                       initial={{ height: 0, opacity: 0 }}
//                       animate={{ height: 'auto', opacity: 1 }}
//                       exit={{ height: 0, opacity: 0 }}
//                       className="overflow-hidden mt-3 pl-5 flex flex-col gap-4 text-base"
//                     >
//                       {servicesLinks.map((item) => (
//                         <Link
//                           key={item.path}
//                           to={item.path}
//                           className={`hover:text-red-400 transition-colors ${
//                             location.pathname === item.path ? 'text-red-500' : ''
//                           }`}
//                           onClick={() => setMobileOpen(false)}
//                         >
//                           {item.name}
//                         </Link>
//                       ))}
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>

//               <motion.a
//                 href="/contact"
//                 whileHover={{ scale: 1.02 }}
//                 className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-4 rounded-xl text-center transition-all mt-4 shadow-lg"
//                 onClick={() => setMobileOpen(false)}
//               >
//                 Contact Us
//               </motion.a>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Spacer so content is not hidden under fixed navbar */}
//       <div className="h-16 sm:h-20" />
//     </>
//   );
// }

// import { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import { Link, useLocation } from 'react-router-dom';

// const navLinks = [
//   { name: 'Home', path: '/' },
//   { name: 'About Us', path: '/about' },
//   { name: 'Career', path: '/career' },
// ];

// const servicesLinks = [
//   { name: 'Technology Consulting', path: '/services/technology-consulting' },
//   { name: 'Proposal Development', path: '/services/proposal-development' },
//   { name: 'Permanent Staffing', path: '/services/permanent-staffing' },
//   { name: 'Global Recruitment', path: '/services/global-recruitment' },
//   { name: 'Staff Augmentation', path: '/services/staff-augmentation' },
//   { name: 'Recruitment Process Outsourcing (RPO)', path: '/services/rpo' },
// ];

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [servicesOpen, setServicesOpen] = useState(false);
//   const location = useLocation();

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   useEffect(() => {
//     setMobileOpen(false);
//     setServicesOpen(false);
//   }, [location.pathname]);

//   return (
//     <>
//       {/* Navbar */}
//       <motion.nav
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         transition={{ duration: 0.6, ease: 'easeOut' }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
//           scrolled
//             ? 'bg-black/60 backdrop-blur-2xl border-b border-white/10 shadow-2xl shadow-black/40'
//             : 'bg-transparent'
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16 sm:h-20">

//             {/* Logo */}
//             <Link to="/" className="flex items-center gap-3 group">
//               <div className="relative">
//                 <div className="absolute -inset-2 rounded-xl bg-red-600/40 blur-xl opacity-70 group-hover:opacity-100 transition-all duration-500" />
//                 <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-red-600 to-red-500 flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-lg">
//                   HG
//                 </div>
//               </div>
//               <span className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
//                 Hire<span className="text-red-500">Genyx</span>
//               </span>
//             </Link>

//             {/* Desktop Nav */}
//             <div className="hidden lg:flex items-center gap-10">
//               {navLinks.map((link) => {
//                 const isActive = location.pathname === link.path;
//                 return (
//                   <Link
//                     key={link.path}
//                     to={link.path}
//                     className={`group relative font-medium transition-colors ${
//                       isActive ? 'text-red-500' : 'text-white/90 hover:text-white'
//                     }`}
//                   >
//                     {link.name}
//                     <span
//                       className={`absolute -bottom-1 left-0 h-0.5 bg-red-500 rounded-full transform transition-transform duration-300 origin-left
//                       ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
//                       style={{ width: '100%' }}
//                     />
//                   </Link>
//                 );
//               })}

//               {/* Services */}
//               <div
//                 className="relative"
//                 onMouseEnter={() => setServicesOpen(true)}
//                 onMouseLeave={() => setServicesOpen(false)}
//               >
//                 <button
//                   className={`flex items-center gap-1.5 font-medium transition-colors ${
//                     location.pathname.startsWith('/services')
//                       ? 'text-red-500'
//                       : 'text-white/90 hover:text-white'
//                   }`}
//                 >
//                   Services
//                   <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
//                 </button>

//                 <AnimatePresence>
//                   {servicesOpen && (
//                     <motion.div
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: 10 }}
//                       transition={{ duration: 0.2 }}
//                       className="absolute top-full left-0 mt-3 w-72 bg-black/60 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
//                     >
//                       {servicesLinks.map((item) => (
//                         <Link
//                           key={item.path}
//                           to={item.path}
//                           className="block px-5 py-3 text-white/90 hover:bg-red-500/20 hover:text-white transition-colors text-sm"
//                         >
//                           {item.name}
//                         </Link>
//                       ))}
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//             </div>

//             {/* CTA - ALWAYS RED */}
//             <div className="hidden lg:block">
//               <motion.a
//                 href="/contact"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.97 }}
//                 className="bg-red-600 hover:bg-red-700 text-white font-semibold px-7 py-3 rounded-xl shadow-lg shadow-red-900/40 transition-all"
//               >
//                 Contact Us
//               </motion.a>
//             </div>

//             {/* Mobile Button */}
//             <button
//               className="lg:hidden text-white"
//               onClick={() => setMobileOpen(!mobileOpen)}
//             >
//               {mobileOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
//             </button>
//           </div>
//         </div>
//       </motion.nav>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: 'auto' }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.4 }}
//             className="lg:hidden fixed top-[4rem] sm:top-20 left-0 right-0 bg-black/70 backdrop-blur-2xl border-b border-white/10 shadow-2xl z-40 overflow-y-auto"
//           >
//             <div className="max-w-7xl mx-auto px-5 py-8 flex flex-col gap-6 text-lg font-medium">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.path}
//                   to={link.path}
//                   className={`transition-colors ${
//                     location.pathname === link.path ? 'text-red-500' : 'text-white/90 hover:text-white'
//                   }`}
//                 >
//                   {link.name}
//                 </Link>
//               ))}

//               {/* Mobile Services */}
//               <div>
//                 <button
//                   onClick={() => setServicesOpen(!servicesOpen)}
//                   className="w-full flex justify-between items-center text-white/90 hover:text-white"
//                 >
//                   Services
//                   <ChevronDown className={`w-6 h-6 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
//                 </button>

//                 <AnimatePresence>
//                   {servicesOpen && (
//                     <motion.div
//                       initial={{ height: 0, opacity: 0 }}
//                       animate={{ height: 'auto', opacity: 1 }}
//                       exit={{ height: 0, opacity: 0 }}
//                       className="overflow-hidden mt-3 pl-5 flex flex-col gap-4 text-base"
//                     >
//                       {servicesLinks.map((item) => (
//                         <Link
//                           key={item.path}
//                           to={item.path}
//                           className="text-white/80 hover:text-white"
//                         >
//                           {item.name}
//                         </Link>
//                       ))}
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>

//               <motion.a
//                 href="/contact"
//                 whileHover={{ scale: 1.02 }}
//                 className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-4 rounded-xl text-center shadow-lg mt-4"
//               >
//                 Contact Us
//               </motion.a>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }


// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Menu, X, ChevronDown } from "lucide-react";
// import { Link, useLocation } from "react-router-dom";

// const navLinks = [
//   { name: "Home", path: "/" },
//   { name: "About Us", path: "/about" },
//   { name: "Career", path: "/career" },
// ];

// const servicesLinks = [
//   { name: "Technology Consulting", path: "/services/technology-consulting" },
//   { name: "Proposal Development", path: "/services/proposal-development" },
//   { name: "Permanent Staffing", path: "/services/permanent-staffing" },
//   { name: "Global Recruitment", path: "/services/global-recruitment" },
//   { name: "Staff Augmentation", path: "/services/staff-augmentation" },
//   { name: "Recruitment Process Outsourcing (RPO)", path: "/services/rpo" },
// ];

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [servicesOpen, setServicesOpen] = useState(false);
//   const location = useLocation();

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   useEffect(() => {
//     setMobileOpen(false);
//     setServicesOpen(false);
//   }, [location.pathname]);

//   return (
//     <>
//       {/* Navbar */}
//       <motion.nav
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         // transition={{ duration: 0.6, ease: "easeOut" }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
//           scrolled
//             ? "bg-black/60 backdrop-blur-2xl border-b border-white/10 shadow-2xl shadow-black/40"
//             : "bg-transparent"
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16 sm:h-20">
//  <Link to="/" className="flex items-center gap-3 group">
//             <img src="public/hiregenyxLogo2.svg" alt="HireGenyx Logo" className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl ml-2 sm:ml-4" />
           
//               {/* <div className="relative">
//                 <div className="absolute -inset-2 rounded-xl bg-red-600/40 blur-xl opacity-70 group-hover:opacity-100 transition-all duration-500" />
//                 <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-red-600 to-red-500 flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-lg">
//                   HG
//                 </div>
//               </div>
//               <span className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
//                 Hire<span className="text-red-500">Genyx</span>
//               </span> */}
//             </Link>

//             {/* Desktop Nav */}
//             <div className="hidden lg:flex items-center gap-10">
//               {navLinks.map((link) => {
//                 const isActive = location.pathname === link.path;
//                 return (
//                   <Link
//                     key={link.path}
//                     to={link.path}
//                     className={`group relative font-medium transition-colors ${
//                       isActive ? "text-red-500" : "text-white/90 hover:text-white"
//                     }`}
//                   >
//                     {link.name}
//                     <span
//                       className={`absolute -bottom-1 left-0 h-0.5 bg-red-500 rounded-full transform transition-transform duration-300 origin-left ${
//                         isActive
//                           ? "scale-x-100"
//                           : "scale-x-0 group-hover:scale-x-100"
//                       }`}
//                       style={{ width: "100%" }}
//                     />
//                   </Link>
//                 );
//               })}

//               {/* Services MAIN LINK + DROPDOWN */}
//               <div
//                 className="relative flex items-center gap-1.5"
//                 onMouseEnter={() => setServicesOpen(true)}
//                 onMouseLeave={() => setServicesOpen(false)}
//               >
//                 {/* MAIN CLICKABLE LINK */}
//                 <Link
//                   to="/services"
//                   className={`group relative font-medium transition-colors ${
//                     location.pathname.startsWith("/services")
//                       ? "text-red-500"
//                       : "text-white/90 hover:text-white"
//                   }`}
//                 >
//                   Services
//                   <span
//                     className={`absolute -bottom-1 left-0 h-0.5 bg-red-500 rounded-full transform transition-transform duration-300 origin-left ${
//                       location.pathname.startsWith("/services")
//                         ? "scale-x-100"
//                         : "scale-x-0 group-hover:scale-x-100"
//                     }`}
//                     style={{ width: "100%" }}
//                   />
//                 </Link>

//                 {/* DROPDOWN ARROW */}
//                 <ChevronDown
//                   className={`w-4 h-4 transition-transform ${
//                     servicesOpen ? "rotate-180" : ""
//                   } text-white/80`}
//                 />

//                 <AnimatePresence>
//                   {servicesOpen && (
//                     <motion.div
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: 10 }}
//                       transition={{ duration: 0.2 }}
//                       className="absolute top-full left-0 mt-3 w-72 bg-black/60 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
//                     >
//                       {servicesLinks.map((item) => (
//                         <Link
//                           key={item.path}
//                           to={item.path}
//                           className="block px-5 py-3 text-white/90 hover:bg-red-500/20 hover:text-white transition-colors text-sm"
//                         >
//                           {item.name}
//                         </Link>
//                       ))}
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//             </div>

//             {/* CTA */}
//             <div className="hidden lg:block">
//               <motion.a
//                 href="/contact"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.97 }}
//                 className="bg-red-600 hover:bg-red-700 text-white font-semibold px-7 py-3 rounded-xl shadow-lg shadow-red-900/40 transition-all"
//               >
//                 Contact Us
//               </motion.a>
//             </div>

//             {/* Mobile Button */}
//             <button
//               className="lg:hidden text-white"
//               onClick={() => setMobileOpen(!mobileOpen)}
//             >
//               {mobileOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
//             </button>
//           </div>
//         </div>
//       </motion.nav>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.4 }}
//             className="lg:hidden fixed top-[4rem] sm:top-20 left-0 right-0 bg-black/70 backdrop-blur-2xl border-b border-white/10 shadow-2xl z-40 overflow-y-auto"
//           >
//             <div className="max-w-7xl mx-auto px-5 py-8 flex flex-col gap-6 text-lg font-medium">
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.path}
//                   to={link.path}
//                   onClick={() => setMobileOpen(false)}
//                   className={`transition-colors ${
//                     location.pathname === link.path
//                       ? "text-red-500"
//                       : "text-white/90 hover:text-white"
//                   }`}
//                 >
//                   {link.name}
//                 </Link>
//               ))}

//               {/* Mobile Services MAIN LINK */}
//               <Link
//                 to="/services"
//                 onClick={() => setMobileOpen(false)}
//                 className={`transition-colors ${
//                   location.pathname.startsWith("/services")
//                     ? "text-red-500"
//                     : "text-white/90 hover:text-white"
//                 }`}
//               >
//                 Services
//               </Link>

//               <motion.a
//                 href="/contact"
//                 whileHover={{ scale: 1.02 }}
//                 className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-4 rounded-xl text-center shadow-lg mt-4"
//               >
//                 Contact Us
//               </motion.a>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }


import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Career", path: "/career" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [services, setServices] = useState([]);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/services");
        const data = await res.json();
        const serviceList = Array.isArray(data) ? data : data.data || [];
        setServices(serviceList.filter((service) => service.active !== false));
      } catch (error) {
        console.error("Navbar service load failed", error);
      }
    };

    fetchServices();
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        // transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-black/60 backdrop-blur-2xl border-b border-white/10 shadow-2xl shadow-black/40"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
 <Link to="/" className="flex items-center gap-3 group">
            <img
  src="/hiregenyxLogo2.svg"
  alt="HireGenyx Logo"
  className="
    w-40 h-44          // bigger on mobile (44 = ~176px)
    sm:w-52 sm:h-52    // even bigger on small screens and up (~208px)
    md:w-60 md:h-60    // desktop size (~240px) – adjust as you like
    rounded-xl
    ml-2 sm:ml-4
    object-contain     // keeps proportions perfect (important for SVG)
    mt-3.5             // vertically center in navbar
  "
/>
              {/* <div className="relative">
                <div className="absolute -inset-2 rounded-xl bg-red-600/40 blur-xl opacity-70 group-hover:opacity-100 transition-all duration-500" />
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-red-600 to-red-500 flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-lg">
                  HG
                </div>
              </div>
              <span className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Hire<span className="text-red-500">Genyx</span>
              </span> */}
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`group relative font-medium transition-colors ${
                      isActive ? "text-red-500" : "text-white/90 hover:text-white"
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-red-500 rounded-full transform transition-transform duration-300 origin-left ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                      style={{ width: "100%" }}
                    />
                  </Link>
                );
              })}

              {/* Services MAIN LINK + DROPDOWN */}
              <div
                className="relative flex items-center gap-1.5"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                {/* MAIN CLICKABLE LINK */}
                <Link
                  to="/services"
                  className={`group relative font-medium transition-colors ${
                    location.pathname.startsWith("/services")
                      ? "text-red-500"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  Services
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-red-500 rounded-full transform transition-transform duration-300 origin-left ${
                      location.pathname.startsWith("/services")
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                    style={{ width: "100%" }}
                  />
                </Link>

                {/* DROPDOWN ARROW */}
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  } text-white/80`}
                />

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-3 w-72 bg-black/60 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
                    >
                      {services.length > 0 ? (
                        services.map((item) => (
                          <Link
                            key={item.slug}
                            to={`/services/${item.slug}`}
                            className="block px-5 py-3 text-white/90 hover:bg-red-500/20 hover:text-white transition-colors text-sm"
                          >
                            {item.title}
                          </Link>
                        ))
                      ) : (
                        <div className="px-5 py-3 text-white/70 text-sm">No services available</div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* CTA */}
            <div className="hidden lg:block">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold px-7 py-3 rounded-xl shadow-lg shadow-red-900/40 transition-all"
              >
                Contact Us
              </motion.a>
            </div>

            {/* Mobile Button */}
            <button
              className="lg:hidden text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:hidden fixed top-[4rem] sm:top-20 left-0 right-0 bg-black/70 backdrop-blur-2xl border-b border-white/10 shadow-2xl z-40 overflow-y-auto"
          >
            <div className="max-w-7xl mx-auto px-5 py-8 flex flex-col gap-6 text-lg font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`transition-colors ${
                    location.pathname === link.path
                      ? "text-red-500"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* Mobile Services MAIN LINK */}
              <Link
                to="/services"
                onClick={() => setMobileOpen(false)}
                className={`transition-colors ${
                  location.pathname.startsWith("/services")
                    ? "text-red-500"
                    : "text-white/90 hover:text-white"
                }`}
              >
                Services
              </Link>

              {services.length > 0 && (
                <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
                  {services.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/services/${item.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="pl-4 text-white/80 hover:text-white transition-colors"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}

              <motion.a
                href="/contact"
                whileHover={{ scale: 1.02 }}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-4 rounded-xl text-center shadow-lg mt-4"
              >
                Contact Us
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

