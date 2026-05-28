import React from 'react'
import { Smartphone, QrCode } from 'lucide-react'

export default function Download() {
  return (
    <section id="download" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="relative bg-gradient-to-br from-green-600 via-green-700 to-green-800 rounded-3xl overflow-hidden grain">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/5 -translate-y-20 translate-x-20" />
          <div className="absolute bottom-0 left-20 w-60 h-60 rounded-full bg-earth-400/10" />

          <div className="relative z-10 px-8 py-16 lg:px-16 lg:py-20">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

              {/* Left */}
              <div className="text-center lg:text-left max-w-xl">
                {/* <div className="inline-flex items-center gap-2 bg-white/15 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                  <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
                  Free Download · No subscription required
                </div> */}

                <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
                  Start Protecting Your Crops Today
                </h2>
                <p className="text-green-100 text-lg mb-8">
                  Join 5 million farmers who trust KrishiCare for smarter, healthier harvests. Available in 22 Indian languages.
                </p>

                
             
              </div>

               </div>
            </div> 
           </div>
        </div> 
    
     
        
    </section>
  ) ;
};


