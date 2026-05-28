
import { Download, Star, Users, CheckCircle } from 'lucide-react'

const badges = [
  { icon: Star,  text: '4.8★ Rating' },
  { icon: Users, text: '5M+ Farmers' },
  { icon: CheckCircle, text: 'Free to Use' },
]

// SVG phone mockup with crop disease UI illustration
function PhoneMockup() {
  return (
    <div className="relative flex justify-center items-center animate-float">
      {/* Glow behind phone */}
      <div className="absolute w-72 h-72 rounded-full bg-green-400/20 blur-3xl" />

      {/* Phone frame */}
      <div className="relative w-[260px] sm:w-[300px] bg-gray-900 rounded-[2.5rem] p-3 shadow-2xl border border-gray-700/50">
        {/* Screen */}
        <div className="bg-white rounded-[2rem] overflow-hidden">
          {/* Status bar */}
          <div className="bg-green-700 px-4 py-2 flex justify-between items-center">
            <span className="text-white text-[10px] font-semibold">KrishiCare</span>
            <div className="w-16 h-4 bg-green-600 rounded-full" />
          </div>

          {/* App content */}
          <div className="p-3 space-y-2 bg-green-50">
            {/* Header */}
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-full bg-green-600 flex items-center justify-center">
                <span className="text-white text-[9px] font-bold">KC</span>
              </div>
              <div>
                <div className="h-2.5 w-20 bg-green-800 rounded-full" />
                <div className="h-1.5 w-14 bg-green-300 rounded-full mt-1" />
              </div>
            </div>

            {/* Scan result card */}
              <div className="bg-white rounded-xl p-3 shadow-sm border border-green-100">
              <div className="w-full h-28 rounded-lg bg-gradient-to-br from-green-200 via-green-100 to-earth-100 flex items-center justify-center relative overflow-hidden">  
                {/* Stylised leaf illustration */}
                 <svg viewBox="0 0 120 100" className="w-24 h-20 opacity-80">
                  <ellipse cx="60" cy="55" rx="38" ry="30" fill="#16a34a" opacity="0.6" transform="rotate(-20 60 55)" />
                  <ellipse cx="55" cy="50" rx="32" ry="25" fill="#22c55e" opacity="0.7" transform="rotate(-20 55 50)" />
                  <line x1="60" y1="75" x2="55" y2="25" stroke="#14532d" strokeWidth="2" strokeLinecap="round" /> 
                  {/* Disease spots */}
                    <circle cx="48" cy="42" r="5" fill="#e3a030" opacity="0.9" />
                  <circle cx="65" cy="55" r="4" fill="#c97d1a" opacity="0.85" />
                  <circle cx="55" cy="60" r="3.5" fill="#a85f12" opacity="0.8" />  
                  {/* Scan line */}
                   <line x1="20" y1="52" x2="100" y2="52" stroke="#16a34a" strokeWidth="1.5" opacity="0.5" strokeDasharray="4 2"/>
                </svg>   
                {/* AI badge */}
                 <div className="absolute top-1.5 right-1.5 bg-green-600 text-white text-[8px] px-1.5 py-0.5 rounded-full font-semibold">AI Scan</div>
              </div>
              <div className="mt-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-gray-800">Leaf Blight Detected</span>
                  <span className="text-[9px] text-earth-500 font-semibold bg-earth-100 px-1.5 py-0.5 rounded-full">92% match</span>
                </div> 
                <div className="h-1.5 w-full bg-green-100 rounded-full mt-1.5">
                  <div className="h-1.5 w-[92%] bg-green-500 rounded-full" />
                </div>
              </div>
            </div> 

            {/* Prescription card */}
            <div className="bg-white rounded-xl p-3 shadow-sm border border-green-100">
              <div className="text-[10px] font-bold text-green-800 mb-1.5">Treatment Plan</div>
              {['Spray Mancozeb 75% WP', 'Remove affected leaves', 'Improve air circulation'].map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 mb-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 flex-shrink-0" />
                  <div className="h-1.5 rounded-full bg-gray-200 flex-1" style={{ width: `${75 - i * 10}%` }} />
                </div>
              ))}
            </div>

            {/* Bottom nav bar */}
            <div className="flex justify-around pt-1 pb-0.5">
              {['🏠','🔍','📸','💬','👤'].map((icon, i) => (
                <div key={i} className={`text-sm p-1 rounded-lg ${i === 2 ? 'bg-green-600 text-white scale-110' : ''}`}>
                  {icon}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Home bar */}
        <div className="flex justify-center mt-2">
          <div className="w-20 h-1 bg-gray-600 rounded-full" />
        </div>
      </div>

      {/* Floating badge - top right */}
      <div className="absolute -top-4 -right-2 sm:right-4 bg-white rounded-2xl px-3 py-2 shadow-xl border border-green-100 animate-fade-in">
        <div className="flex items-center gap-1.5">
          <span className="text-lg">🌾</span>
          <div>
            <div className="text-[10px] font-bold text-gray-800">Wheat Rust</div>
            <div className="text-[9px] text-green-600">Identified in 2s</div>
          </div>
        </div>
      </div>

      {/* Floating badge - bottom left */}
      <div className="absolute -bottom-2 -left-2 sm:left-4 bg-white rounded-2xl px-3 py-2 shadow-xl border border-green-100 animate-fade-in delay-300">
        <div className="flex items-center gap-1.5">
          <span className="text-lg">✅</span>
          <div>
            <div className="text-[10px] font-bold text-gray-800">Treatment Sent</div>
            <div className="text-[9px] text-earth-500">Expert reviewed</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen hero-mesh grain pt-24 pb-16 overflow-hidden">
      {/* Decorative leaf shapes */}
      <div className="leaf-deco top-10 -left-20 rotate-12 opacity-60" />
      <div className="leaf-deco bottom-20 right-0 -rotate-45 opacity-40" style={{ borderRadius: '70% 0 70% 0' }} />

      {/* Subtle grid lines */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(#16a34a 1px, transparent 1px), linear-gradient(90deg, #16a34a 1px, transparent 1px)', backgroundSize: '60px 60px' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-6 items-center min-h-[calc(100vh-6rem)]">

          {/* Left: Text content */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Eyebrow badge */}
            {/* <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 text-sm font-semibold px-4 py-1.5 rounded-full border border-green-200 reveal">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-slow" />
              #1 Crop Care App for Indian Farmers
            </div> */}

            {/* Headline */}
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight text-green-950 reveal delay-100">
              Healthy Crops,{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-green-600">Happier</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-earth-200 -z-0 rounded" />
              </span>{' '}
              Harvests
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-xl reveal delay-200">
              KrishiCare helps Indian farmers diagnose crop diseases instantly, get expert-backed treatments, and grow with confidence — in your language, at no cost.
            </p>

            {/* CTA buttons */}
            {/* <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start reveal delay-300">
              <a
                href="#download"
                className="group flex items-center justify-center gap-2 px-7 py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-2xl shadow-lg shadow-green-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <Download className="w-5 h-5 group-hover:animate-bounce" />
                Download Free App
              </a>
              <a
                href="#features"
                className="flex items-center justify-center gap-2 px-7 py-4 bg-white hover:bg-green-50 text-green-800 font-semibold rounded-2xl border-2 border-green-200 hover:border-green-400 transition-all duration-200"
              >
                Learn More
              </a>
            </div> */}

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-4 justify-center lg:justify-start reveal delay-400">
              {badges.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-sm text-gray-600 font-medium">
                  <Icon className="w-4 h-4 text-green-600" />
                  {text}
                </div>
              ))}
            </div>

            {/* Trusted by line */}
             {/* <div className="pt-4 reveal delay-500">
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">Trusted by farmers across</p>    Trusted by farmers across

  
              <div className="flex flex-wrap gap-x-6 gap-y-1 justify-center lg:justify-start">
                {['Uttar Pradesh', 'Punjab', 'Maharashtra', 'Karnataka', 'Bihar'].map(state => (
                  <span key={state} className="text-sm font-medium text-gray-500">{state}</span>
                ))}
              </div>
            </div> */}
           </div> 

          {/* Right: Phone mockup */}
          <div className="flex justify-center lg:justify-end reveal delay-200">
            <PhoneMockup />
          </div>

        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 40C360 80 1080 0 1440 40V80H0V40Z" fill="white" />
        </svg>
      </div>
    </section>
  );
};



