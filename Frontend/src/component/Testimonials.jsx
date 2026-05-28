import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Ramesh Patel',
    role: 'Farmer',
    location: 'Gujarat',
    avatar: '👨‍🌾',
    rating: 5,
    text: 'KrishiCare ne meri fasal bachali. Pehle diagnosis ke liye shahar jaana padta tha, ab ghar baithe hi solution mil jaata hai. Bahut achha app hai!',
    crop: 'Cotton Farmer',
  },
  {
    name: 'Dr. Priya Sharma',
    role: 'Agronomist',
    location: 'Haryana',
    avatar: '👩‍🔬',
    rating: 5,
    text: 'As an agricultural consultant, I recommend KrishiCare to all my clients. The disease detection accuracy is impressive and the treatment suggestions are practically sound.',
    crop: 'Agricultural Consultant',
  },
  {
    name: 'Sukhdev Singh',
    role: 'Progressive Farmer',
    location: 'Punjab',
    avatar: '🧑‍🌾',
    rating: 5,
    text: 'Used 3 different apps before finding KrishiCare. The weather alerts and expert community feature saved my wheat crop from rust this season. Highly recommended!',
    crop: 'Wheat & Rice Farmer',
  },
  {
    name: 'Meena Devi',
    role: 'Woman Farmer',
    location: 'Bihar',
    avatar: '👩‍🌾',
    rating: 5,
    text: 'Hindi mein milti hai poori jaankari. Hamare gaon ki mahilayein bhi ab khud hi diagnosis kar leti hain. Sach mein bahut faydemand app hai.',
    crop: 'Vegetable Farmer',
  },
  {
    name: 'Karthik Reddy',
    role: 'Farmer',
    location: 'Andhra Pradesh',
    avatar: '👨‍🌾',
    rating: 5,
    text: 'Telugu lo information chala helpful ga undi. Naa paddy crops ki disease instant ga identify chesindi. Thanks KrishiCare team!',
    crop: 'Paddy Farmer',
  },
]

function StarRating({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-earth-400 text-earth-400" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)

  const prev = () => setActive(a => (a === 0 ? testimonials.length - 1 : a - 1))
  const next = () => setActive(a => (a === testimonials.length - 1 ? 0 : a + 1))

  return (
    <section className="py-24 bg-gradient-to-b from-green-950 to-green-900 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-green-800/40 -translate-x-32 -translate-y-32" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-green-800/30 translate-x-32 translate-y-32" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-green-400 font-semibold text-sm uppercase tracking-widest">Voices from the field</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-3">
            What Our Farmers Say
          </h2>
        </div>

        {/* Featured testimonial */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 lg:p-12 text-center">
            {/* Avatar */}
            <div className="text-5xl mb-4">{testimonials[active].avatar}</div>

            {/* Stars */}
            <div className="flex justify-center mb-5">
              <StarRating />
            </div>

            {/* Quote */}
            <blockquote className="text-white/90 text-lg lg:text-xl leading-relaxed mb-6 italic font-light">
              "{testimonials[active].text}"
            </blockquote>

            {/* Author */}
            <div>
              <p className="font-semibold text-white text-lg">{testimonials[active].name}</p>
              <p className="text-green-300 text-sm">{testimonials[active].crop} · {testimonials[active].location}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === active ? 'w-8 h-2.5 bg-green-400' : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Smaller testimonial cards row */}
        <div className="grid md:grid-cols-3 gap-4 mt-12 opacity-70">
          {testimonials.slice(0, 3).map((t, i) => (
            <button
              key={t.name}
              onClick={() => setActive(i)}
              className={`text-left p-5 rounded-2xl border transition-all duration-200 ${
                active === i
                  ? 'bg-white/20 border-white/40'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{t.avatar}</span>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-green-400 text-xs">{t.location}</p>
                </div>
              </div>
              <p className="text-white/70 text-xs leading-relaxed line-clamp-2">{t.text}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
