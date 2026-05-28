// import React from 'react'

// const stats = [
//   { value: '5M+',   label: 'Active Farmers',         emoji: '👨‍🌾' },
//   { value: '50M+',  label: 'Diagnoses Done',          emoji: '🔬' },
//   { value: '500+',  label: 'Crop Diseases Covered',   emoji: '🌿' },
//   { value: '22',    label: 'Indian Languages',         emoji: '🇮🇳' },
// ]

// export default function Stats() {
//   return (
//     <section className="py-16 bg-white">
//       <div className="max-w-7xl mx-auto px-6 lg:px-10">
//         <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-10">
//           KrishiCare in numbers — India's most trusted agri-tech platform
//         </p>

//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
//           {stats.map(({ value, label, emoji }, i) => (
//             <div
//               key={label}
//               className="group text-center p-8 rounded-3xl border border-green-100 bg-gradient-to-b from-green-50 to-white hover:border-green-300 hover:shadow-lg hover:shadow-green-100/50 transition-all duration-300 cursor-default"
//               style={{ animationDelay: `${i * 100}ms` }}
//             >
//               <div className="text-3xl mb-3">{emoji}</div>
//               <div className="font-display text-4xl lg:text-5xl font-extrabold text-green-700 mb-1 group-hover:text-green-600 transition-colors">
//                 {value}
//               </div>
//               <p className="text-sm text-gray-500 font-medium">{label}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }


import React from 'react'

const features = [
  {
    title: 'Instant Detection',
    desc: 'Get crop disease results in seconds with smart AI.',
    emoji: '⚡',
  },
  {
    title: 'Smart Analysis',
    desc: 'Advanced system ensures accurate diagnosis.',
    emoji: '🧠',
  },
  {
    title: 'Easy to Use',
    desc: 'Simple and user-friendly interface for everyone.',
    emoji: '👌',
  },
  {
    title: '24/7 Access',
    desc: 'Use anytime, anywhere without any hassle.',
    emoji: '🌍',
  },
]

export default function Features() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-green-600 uppercase tracking-widest">
            Why Choose KrishiCare
          </p>

          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-3">
            Smart & Simple Farming Solution
          </h2>

          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Experience a modern way to protect your crops using AI-powered technology.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, index) => (
            <div
              key={index}
              className="group text-center p-8 rounded-3xl border border-green-100 bg-white shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Emoji */}
              <div className="text-4xl mb-4 transform group-hover:scale-110 transition duration-300">
                {item.emoji}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-green-700 transition">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-relaxed">
                {item.desc}
              </p>

              {/* Bottom Accent Line */}
              <div className="w-0 h-1 bg-green-500 mx-auto mt-4 group-hover:w-12 transition-all duration-300 rounded-full"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}