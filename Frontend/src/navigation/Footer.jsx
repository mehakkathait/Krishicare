//     import React from 'react'
// import {
//   Sprout,
//   Mail,
//   Phone,
//   MapPin,
//   Globe,
//   Share2
// } from 'lucide-react'
// // import { FacebookIcon } from 'lucide-react'
// import { FaInstagram, FaYoutube, FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";

// const footerLinks = {
//   'For Farmers': [
//     { label: 'KrishiCare App', href: '#' },
//     { label: 'Crop Diagnosis', href: '#' },
//     { label: 'Disease Library', href: '#library' },
//     { label: 'Weather Alerts', href: '#' },
//     { label: 'Agri Marketplace', href: '#' },
//   ],
//   'For Businesses': [
//     // { label: 'API Toolkit', href: '#' },
//     { label: 'Crop Intelligence', href: '#' },
//     { label: 'Demand Creation', href: '#' },
//     { label: 'Book a Demo', href: '#' },
//   ],
//   'Company': [
//     { label: 'About Us', href: '#' },
//     { label: 'Blog & News', href: '#news' },
//     { label: 'Careers', href: '#' },
//     { label: 'Press & Media', href: '#' },
//     { label: 'Contact Us', href: '#' },
//   ],
// }

// // const socials = [
// //   { icon: InstagramIcon, href: '#', label: 'Instagram' },
// //   { icon: YoutubeIcon,   href: '#', label: 'YouTube' },
// //   { icon: FacebookIcon,  href: '#', label: 'Facebook' },
// //   { icon: TwitterIcon,   href: '#', label: 'Twitter' },
// //   { icon: LinkedinIcon,  href: '#', label: 'LinkedIn' },
// // ]

// const socials = [
//   { icon: FaInstagram, href: '#', label: 'Instagram' },
//   // { icon: FaYoutube,   href: '#', label: 'YouTube' },
//   { icon: FaFacebook,  href: '#', label: 'Facebook' },
//   // { icon: FaTwitter,   href: '#', label: 'Twitter' },
//   // { icon: FaLinkedin,  href: '#', label: 'LinkedIn' },
// ]


// export default function Footer() {
//   return (
//     <footer className="bg-green-950 text-green-100">
//       {/* Main footer */}
//       <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-10">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

//           {/* Brand column */}
//           <div className="lg:col-span-2">
//             {/* Logo */}
//             <a href="#" className="flex items-center gap-2.5 mb-5">
//               <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center">
//                 <Sprout className="w-5 h-5 text-white" />
//               </div>
//               <span className="font-display text-2xl font-bold text-white">
//                 Krishi<span className="text-earth-400">Care</span>
//               </span>
//             </a>

//             <p className="text-green-300 text-sm leading-relaxed mb-6 max-w-xs">
//               Empowering Indian farmers with AI-powered crop diagnostics, expert advice, and smart agricultural tools — free, in your language.
//             </p>
 
//             {/* Contact */}
//             <div className="space-y-2 text-sm text-green-400">
//               <div className="flex items-center gap-2">
//                 <Mail className="w-4 h-4" /> support@krishicare.in
//               </div>
//               <div className="flex items-center gap-2">
//                 <Phone className="w-4 h-4" /> 1800-XXX-XXXX (Toll Free)
//               </div>
//               <div className="flex items-center gap-2">
//                 <MapPin className="w-4 h-4" /> Dehradun, India
//               </div>
//             </div>

//             {/* Socials */}
//             <div className="flex items-center gap-3 mt-6">
//               {socials.map(({ icon: Icon, href, label }) => (
//                 <a
//                   key={label}
//                   href={href}
//                   aria-label={label}
//                   className="w-9 h-9 rounded-xl bg-green-800/60 hover:bg-green-700 flex items-center justify-center text-green-300 hover:text-white transition-all"
//                 >
//                   <Icon className="w-4 h-4" />
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Link columns */}
//           {Object.entries(footerLinks).map(([heading, links]) => (
//             <div key={heading}>
//               <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">{heading}</h4>
//               <ul className="space-y-2.5">
//                 {links.map(link => (
//                   <li key={link.label}>
//                     <a
//                       href={link.href}
//                       className="text-green-400 hover:text-white text-sm transition-colors"
//                     >
//                       {link.label}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>

//         {/* App badges */}
//         <div className="border-t border-green-800/60 mt-12 pt-8">
//           <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
//             <div className="flex items-center gap-3">
//               <a href="#" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm font-medium transition-all">
//                 <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M3.18 23.76c.23.13.5.13.73 0l11.59-6.7-2.53-2.53-9.79 9.23zM.28 1.37C.1 1.63 0 1.96 0 2.33v19.34c0 .37.1.7.28.96l.07.07 10.82-10.82v-.25L.35 1.3l-.07.07zM21.1 10.27L17.96 8.4l-2.85 2.85 2.85 2.85 3.14-1.87c.9-.52.9-1.37 0-1.96zM3.91.24L15.5 6.94 12.97 9.47 3.18.24c.23-.13.5-.13.73 0z"/>
//                 </svg>
//                 Google Play
//               </a>
//               <a href="#" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm font-medium transition-all">
//                 <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
//                 </svg>
//                 App Store
//               </a>
//             </div>

//             <p className="text-green-500 text-xs">
//               © {new Date().getFullYear()} KrishiCare Technologies Pvt. Ltd. · Made with ❤️ for Indian Farmers
//             </p>
//           </div>

//           {/* Legal links */}
//           <div className="flex flex-wrap gap-4 justify-center mt-4">
//             {['Privacy Policy', 'Terms of Use', 'Imprint', 'Cookie Policy', 'Sitemap'].map(item => (
//               <a key={item} href="#" className="text-xs text-green-600 hover:text-green-300 transition-colors">
//                 {item}
//               </a>
//             ))}
//           </div>
//         </div>
//       </div>
//     </footer>
//   )
// } 

import React from "react";
import { Link } from "react-router-dom";
import { Sprout } from "lucide-react";
import { FaInstagram, FaFacebook } from "react-icons/fa";

export default function Footer() {

  // Scroll To Top
  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gradient-to-r from-green-950 to-green-900 text-white mt-20">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">

        {/* Logo */}
        <div className="flex flex-col items-center text-center">

          <div className="flex items-center gap-3 mb-4">
            
            <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center shadow-lg">
              <Sprout className="w-6 h-6 text-white" />
            </div>

            <h2 className="text-4xl font-bold">
              Krishi<span className="text-green-400">Care</span>
            </h2>
          </div>

          {/* Description */}
          <p className="text-green-100/70 max-w-2xl text-lg leading-relaxed mb-10">
            Smart AI-powered farming platform helping farmers detect crop
            diseases and improve productivity.
          </p>

          {/* Footer Links */}
          <div className="flex flex-wrap justify-center gap-8 mb-10">

            <Link
              to="/"
              onClick={handleClick}
              className="text-lg text-green-100 hover:text-green-400 transition-all duration-300"
            >
              Home
            </Link>

            <Link
              to="/library"
              onClick={handleClick}
              className="text-lg text-green-100 hover:text-green-400 transition-all duration-300"
            >
              Pests & Diseases
            </Link>

            <Link
              to="/about"
              onClick={handleClick}
              className="text-lg text-green-100 hover:text-green-400 transition-all duration-300"
            >
              About us
            </Link>

            <Link
              to="/disease"
              onClick={handleClick}
              className="text-lg text-green-100 hover:text-green-400 transition-all duration-300"
            >
              Disease Solution
            </Link>

            <Link
              to="/guidance"
              onClick={handleClick}
              className="text-lg text-green-100 hover:text-green-400 transition-all duration-300"
            >
              Guidance
            </Link>

          </div>

         

          {/* Bottom */}
          <div className="border-t border-white/10 pt-6 w-full">
            <p className="text-sm text-green-100/60">
              © 2026 KrishiCare. Made with ❤️ for Indian Farmers
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}