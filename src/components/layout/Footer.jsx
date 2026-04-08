// // src/components/layout/Footer.jsx
// import { Linkedin, Instagram, Twitter, Facebook, Mail, Phone } from 'lucide-react';

// export default function Footer() {
//   return (
//     <footer className="bg-gray-950 text-gray-400">
//       <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 pb-10">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

//           {/* Logo + Description */}
//           <div className="md:col-span-1">
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-red-500 flex items-center justify-center text-white font-bold text-2xl shadow-md">
//                 HG
//               </div>
//               <div>
//                 <div className="text-2xl font-bold text-white tracking-tight">
//                   Hire<span className="text-red-500">Genyx</span>
//                 </div>
//                 <div className="text-xs text-gray-500">Talent Redefined</div>
//               </div>
//             </div>
//             <p className="text-sm leading-relaxed">
//               Connecting top talent with forward-thinking organizations worldwide.
//             </p>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h3 className="font-semibold text-white mb-4">Company</h3>
//             <ul className="space-y-2 text-sm">
//               <li><a href="#" className="hover:text-red-400 transition-colors">About Us</a></li>
//               <li><a href="#" className="hover:text-red-400 transition-colors">Services</a></li>
//               <li><a href="#" className="hover:text-red-400 transition-colors">Careers</a></li>
//               <li><a href="#" className="hover:text-red-400 transition-colors">Blog</a></li>
//             </ul>
//           </div>

//           {/* Services */}
//           <div>
//             <h3 className="font-semibold text-white mb-4">Services</h3>
//             <ul className="space-y-2 text-sm">
//               <li><a href="#" className="hover:text-red-400 transition-colors">Permanent Staffing</a></li>
//               <li><a href="#" className="hover:text-red-400 transition-colors">Staff Augmentation</a></li>
//               <li><a href="#" className="hover:text-red-400 transition-colors">Global Recruitment</a></li>
//               <li><a href="#" className="hover:text-red-400 transition-colors">RPO</a></li>
//               <li><a href="#" className="hover:text-red-400 transition-colors">Technology Consulting</a></li>
//             </ul>
//           </div>

//           {/* Contact Info */}
//           <div>
//             <h3 className="font-semibold text-white mb-4">Get in Touch</h3>
//             <div className="space-y-4">
//               <div className="flex items-start gap-3">
//                 <Mail className="w-5 h-5 mt-0.5 text-red-500" />
//                 <div>
//                   <div className="text-white text-sm">info@hiregenyx.com</div>
//                   <div className="text-xs">General inquiries</div>
//                 </div>
//               </div>
//               <div className="flex items-start gap-3">
//                 <Phone className="w-5 h-5 mt-0.5 text-red-500" />
//                 <div>
//                   <div className="text-white text-sm">+1 (302) 231-1622</div>
//                   <div className="text-xs text-gray-500">USA</div>
//                   <div className="text-white text-sm mt-1">+91 77809 84005</div>
//                   <div className="text-xs text-gray-500">India</div>
//                 </div>
//               </div>
//             </div>

//             {/* Social Icons */}
//             <div className="flex gap-4 mt-8">
//               <a href="#" className="hover:text-red-500 transition-colors"><Linkedin className="w-5 h-5" /></a>
//               <a href="#" className="hover:text-red-500 transition-colors"><Instagram className="w-5 h-5" /></a>
//               <a href="#" className="hover:text-red-500 transition-colors"><Twitter className="w-5 h-5" /></a>
//               <a href="#" className="hover:text-red-500 transition-colors"><Facebook className="w-5 h-5" /></a>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Bar */}
//         <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs">
//           <div>© 2026 HireGenyx. All rights reserved.</div>
//           <div className="flex gap-6 mt-4 md:mt-0">
//             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
//             <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
//             <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
//           </div>
//           <div className="mt-4 md:mt-0 text-gray-500">Made with ❤️ for talent excellence</div>
//         </div>
//       </div>
//     </footer>
//   );
// }


// src/components/layout/Footer.jsx
import { Mail, Phone, ArrowRight, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-gray-400">
      {/* Red Top Bar */}
      <div className="h-1.5 bg-red-600 w-full" />

      <div className="max-w-7xl mx-auto px-6 pt-14 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12">

          {/* Logo + Tagline */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-black text-4xl tracking-tighter">HG</span>
              </div>
              <div>
                <div className="text-4xl font-bold text-white tracking-tighter">
                  Hire<span className="text-red-500">Genyx</span>
                </div>
                <div className="text-xs font-medium text-red-400 tracking-[3px] mt-1">TALENT REDEFINED</div>
              </div>
            </div>
            <p className="text-gray-300 max-w-xs">
              Connecting exceptional talent with visionary companies worldwide.
            </p>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2">
            <div className="uppercase text-red-500 text-xs font-semibold tracking-widest mb-5">COMPANY</div>
            <div className="space-y-3 text-sm">
              <div><a href="#" className="hover:text-white transition-colors">About Us</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Our Services</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Careers</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Blog</a></div>
            </div>
          </div>

          {/* Services Links */}
          <div className="md:col-span-3">
            <div className="uppercase text-red-500 text-xs font-semibold tracking-widest mb-5">SERVICES</div>
            <div className="space-y-3 text-sm">
              <div><a href="#" className="hover:text-white transition-colors">Permanent Staffing</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Staff Augmentation</a></div>
              <div><a href="#" className="hover:text-white transition-colors">RPO</a></div>
              <div><a href="#" className="hover:text-white transition-colors">Global Recruitment</a></div>
            </div>
          </div>

          {/* Offices & Contact Info */}
          <div className="md:col-span-3">
            <div className="uppercase text-red-500 text-xs font-semibold tracking-widest mb-6">OFFICES</div>

            <div className="grid grid-cols-1 gap-8">
              {/* Branch Office */}
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-red-600/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <div className="text-white text-sm font-medium">Branch Office</div>
                  <div className="text-gray-400 text-xs">Srinagar, J&K 190021 – India</div>
                </div>
              </div>

              {/* Head Office */}
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-red-600/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <div className="text-white text-sm font-medium">Head Office</div>
                  <div className="text-gray-400 text-xs">Wilmington, DE 19801 – USA</div>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-red-600/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <div className="text-white text-sm font-medium">Email</div>
                  <div className="text-gray-400 text-xs">info@hiregenyx.com</div>
                  <div className="text-xs text-gray-500">General Enquiries</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-14 pt-10 border-t border-zinc-800">
          <div className="uppercase text-red-500 text-xs font-semibold tracking-widest mb-3">STAY UPDATED</div>
          <div className="flex max-w-md">
            <input
              type="email"
              placeholder="Enter your email address"
              className="bg-zinc-900 border border-zinc-700 px-5 py-4 text-sm rounded-l-2xl focus:outline-none focus:border-red-600 placeholder-gray-500 flex-1"
            />
            <button className="bg-red-600 px-6 rounded-r-2xl hover:bg-red-700 transition-colors">
              <ArrowRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-zinc-800 flex flex-wrap gap-4 justify-between items-center text-xs">
          <div>© 2026 HireGenyx. All Rights Reserved.</div>
          <div className="flex gap-6">
            
            <a href="/privacy-policy" className="hover:text-white transition-colors">Privacy</a>
            <a href="/terms-conditions" className="hover:text-white transition-colors">Terms</a>
            <a href="#cookies" className="hover:text-white transition-colors">Cookies</a>
            <a href="#sitemap" className="hover:text-white transition-colors">Sitemap</a>
          </div>
          <div className="text-zinc-600">Crafted with precision</div>
        </div>
      </div>
    </footer>
  );
}