// import React from 'react'
// import { Camera, Users, BookOpen, CloudRain, ShoppingBag, BarChart3 } from 'lucide-react'

// const features = [
//   {
//     icon: Camera,
//     color: 'bg-green-100 text-green-700',
//     title: 'Instant Crop Diagnosis',
//     description: 'Take a photo of your ailing crop and receive an AI-powered diagnosis with treatment suggestions — all within seconds. Completely free.',
//     cta: 'Try Diagnosis',
//     href: '#download',
//   },
//   // {
//   //   icon: Users,
//   //   color: 'bg-earth-100 text-earth-600',
//   //   title: 'Expert Community',
//   //   description: 'Ask questions and get answers from a network of verified agronomists and experienced farmers across India. Never farm alone.',
//   //   cta: 'Join Community',
//   //   href: '#download',
//   // },
//   {
//     icon: BookOpen,
//     color: 'bg-green-100 text-green-700',
//     title: 'Crop Disease Library',
//     description: 'Browse our extensive library of 500+ crop diseases with detailed information on identification, prevention, and both organic and chemical treatments.',
//     cta: 'Explore Library',
//     href: '#library',
//   },
//   {
//     icon: CloudRain,
//     color: 'bg-blue-100 text-blue-700',
//     title: 'Local Weather Alerts',
//     description: 'Get hyper-local weather forecasts and pest/disease outbreak alerts tailored to your location and crop type so you can plan ahead.',
//     cta: 'Check Weather',
//     href: '#download',
//   },
//   // {
//   //   icon: ShoppingBag,
//   //   color: 'bg-earth-100 text-earth-600',
//   //   title: 'Agri-Inputs Marketplace',
//   //   description: 'Buy recommended seeds, fertilisers, and pesticides at competitive prices delivered directly to your village — no middlemen.',
//   //   cta: 'Shop Now',
//   //   href: '#download',
//   // },
//   {
//     icon: BarChart3,
//     color: 'bg-green-100 text-green-700',
//     title: 'Yield Analytics',
//     description: 'Track your farm\'s performance over seasons, compare yields with local benchmarks, and get personalised recommendations to increase productivity.',
//     cta: 'View Analytics',
//     href: '#download',
//   },
// ]

// export default function Features() {
//   return (
//     <section id="features" className="py-24 bg-white relative">
//       {/* Background accent */}
//       <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-green-50 blur-3xl -z-0" />

//       <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
//         {/* Section header */}
//         <div className="text-center max-w-2xl mx-auto mb-16">
//           <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">Everything you need</span>
//           <h2 className="font-display text-4xl sm:text-5xl font-bold text-green-950 mt-3 mb-4">
//             Boost Your Crop Production
//           </h2>
//           <p className="text-gray-500 text-lg">
//             From disease detection to market access — KrishiCare is your complete farming companion.
//           </p>
//         </div>

//         {/* Features grid */}
        
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {features.map(({ icon: Icon, color, title, description, cta, href }, i) => (
//             <div
//               key={title}
//               className="card-hover group p-8 rounded-3xl border border-gray-100 bg-white shadow-sm hover:border-green-200"
//             >
//               {/* Icon */}
//               <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
//                 <Icon className="w-7 h-7" />
//               </div>

//               {/* Content */}
//               <h3 className="font-display text-xl font-bold text-gray-900 mb-3">{title}</h3>
//               <p className="text-gray-500 text-sm leading-relaxed mb-5">{description}</p>

//               {/* CTA link */}
//               <a
//                 href={href}
//                 className="inline-flex items-center gap-1 text-green-700 font-semibold text-sm hover:gap-2 transition-all group-hover:text-green-600"
//               >
//                 {cta}
//                 <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                 </svg>
//               </a>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

// import React from 'react'
// import { Camera, Leaf, ShieldCheck, TrendingUp, CloudRain, BookOpen } from 'lucide-react'

// const features = [
//   {
//     icon: Camera,
//     color: 'bg-green-100 text-green-700',
//     title: 'Scan Your Crop',
//     description: 'Upload a clear image of your crop to detect diseases quickly and accurately.',
//     cta: 'Start Scan',
//     href: '#upload',
//   },
//   {
//     icon: Leaf,
//     color: 'bg-green-100 text-green-700',
//     title: 'Identify Issues',
//     description: 'Understand what is affecting your plant with simple and clear results.',
//     cta: 'View Details',
//     href: '#result',
//   },
//   {
//     icon: ShieldCheck,
//     color: 'bg-blue-100 text-blue-700',
//     title: 'Protect Crops',
//     description: 'Get effective solutions to prevent further damage and keep crops healthy.',
//     cta: 'See Solutions',
//     href: '#solution',
//   },
//   {
//     icon: TrendingUp,
//     color: 'bg-green-100 text-green-700',
//     title: 'Improve Yield',
//     description: 'Take better farming decisions to increase productivity and crop quality.',
//     cta: 'Learn More',
//     href: '#about',
//   },
//   {
//     icon: CloudRain,
//     color: 'bg-blue-100 text-blue-700',
//     title: 'Weather Support',
//     description: 'Stay updated with weather conditions to plan your farming activities better.',
//     cta: 'Check Weather',
//     href: '#weather',
//   },
//   {
//     icon: BookOpen,
//     color: 'bg-green-100 text-green-700',
//     title: 'Farming Guide',
//     description: 'Access helpful guides and tips for better crop care and disease prevention.',
//     cta: 'Read Guide',
//     href: '#guide',
//   },
// ]

// export default function Features() {
//   return (
//     <section id="features" className="py-24 bg-white relative">
      
//       <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-green-50 blur-3xl -z-0" />

//       <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
//         {/* Header */}
//         <div className="text-center max-w-2xl mx-auto mb-16">
//           <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">
//             How it works
//           </span>

//           <h2 className="font-display text-4xl sm:text-5xl font-bold text-green-950 mt-3 mb-4">
//             Complete Farming Support in One Place
//           </h2>

//           <p className="text-gray-500 text-lg">
//             Everything you need to manage crop health and improve your farming experience.
//           </p>
//         </div>

//         {/* Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {features.map(({ icon: Icon, color, title, description, cta, href }) => (
//             <div
//               key={title}
//               className="card-hover group p-8 rounded-3xl border border-gray-100 bg-white shadow-sm hover:border-green-200"
//             >
//               <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
//                 <Icon className="w-7 h-7" />
//               </div>

//               <h3 className="font-display text-xl font-bold text-gray-900 mb-3">
//                 {title}
//               </h3>

//               <p className="text-gray-500 text-sm leading-relaxed mb-5">
//                 {description}
//               </p>

//               <a
//                 href={href}
//                 className="inline-flex items-center gap-1 text-green-700 font-semibold text-sm hover:gap-2 transition-all group-hover:text-green-600"
//               >
//                 {cta}
//                 <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                 </svg>
//               </a>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   )
// }


import React from 'react'
import {
  Camera,
  Leaf,
  ShieldCheck,
  TrendingUp,
  CloudRain,
  BookOpen,
} from 'lucide-react'

const features = [
  {
    icon: Camera,
    color: 'bg-green-100 text-green-700',
    title: 'Scan Your Crop',
    description:
      'Upload a clear image of your crop to detect diseases quickly and accurately.',
  },
  {
    icon: Leaf,
    color: 'bg-green-100 text-green-700',
    title: 'Identify Issues',
    description:
      'Understand what is affecting your plant with simple and clear results.',
  },
  {
    icon: ShieldCheck,
    color: 'bg-blue-100 text-blue-700',
    title: 'Protect Crops',
    description:
      'Get effective solutions to prevent further damage and keep crops healthy.',
  },
  {
    icon: TrendingUp,
    color: 'bg-green-100 text-green-700',
    title: 'Improve Yield',
    description:
      'Take better farming decisions to increase productivity and crop quality.',
  },
  {
    icon: CloudRain,
    color: 'bg-blue-100 text-blue-700',
    title: 'Weather Support',
    description:
      'Stay updated with weather conditions to plan your farming activities better.',
  },
  {
    icon: BookOpen,
    color: 'bg-green-100 text-green-700',
    title: 'Farming Guide',
    description:
      'Access helpful guides and tips for better crop care and disease prevention.',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white relative">
      
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-green-50 blur-3xl -z-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">
            How it works
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold text-green-950 mt-3 mb-4">
            Complete Farming Support in One Place
          </h2>

          <p className="text-gray-500 text-lg">
            Everything you need to manage crop health and improve your farming experience.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map(({ icon: Icon, color, title, description }) => (
            <div
              key={title}
              className="group p-8 rounded-3xl border border-gray-100 bg-white shadow-sm hover:border-green-200 transition-all duration-300"
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                <Icon className="w-7 h-7" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}