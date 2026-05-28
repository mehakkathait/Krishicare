import React from "react";


const Librarydata = [
    {
      img: "/images/stink-bugs-on-maize,-millet-and-sorghum-sorghum-.jpg",  
    color: 'bg-green-100 text-green-700',
    title: 'Stink Bugs on Maize and Sorghum',
    description: 'Small white to brown spots appear on leaves, which may enlarge and cause leaf damage.'
   },
    {
        img: "/images/scarab-Beetles.jpeg",
        color: 'bg-green-100 text-green-700',
        title: 'Scarab Beetles / White Grubs',
        description: 'White grubs damage roots, leading to weak and dying plants.'

    },

    {
        img:"/images/sorghum-rust.jpeg",
        color: 'bg-green-100 text-green-700',
        title: 'Rust of Sorghum',
        description: 'Small reddish-brown spots appear on leaves, which later turn dark and reduce crop growth.'

    },

    {
        img:"/images/wind- damage.jpeg",
        color: 'bg-green-100 text-green-700',
        title: 'Wind Damage on Citrus',
        description: 'Strong winds cause leaf tearing, fruit drop, and broken branches, affecting plant growth and yield.'

    },

    {
        img:"/images/spotted-stemborer.jpeg",
        color: 'bg-green-100 text-green-700',
        title: 'Spotted Stemborer',
        description: 'Larvae bore into stems, causing holes, dead hearts, and weak plant growth.'

    },

    {
        img:"/images/Powdery-scab.png",
        color: 'bg-green-100 text-green-700',
        title: 'Powdery Scab',
        description: 'White powdery patches appear on tubers or roots, causing rough skin and reduced crop quality.'

    },

    {
        img:"/images/sooty-mold.jpeg",
        color: 'bg-green-100 text-green-700',
        title: 'Sooty Mold',
        description: 'Black soot-like coating forms on leaves, blocking sunlight and reducing plant growth.'

    },

    {
        img:"/images/olive-fruit-fly.jpeg",
        color: 'bg-green-100 text-green-700',
        title: 'Olive Fruit Fly',
        description: 'Larvae feed inside fruits, causing rotting, premature fruit drop, and reduced yield.'

    },

    {
        img:"/images/sheath-rot-rice.png",
        color: 'bg-green-100 text-green-700',
        title: 'Sheath Rot of Rice',
        description: 'Brown or black lesions appear on the leaf sheath, leading to rotting and poor grain development.'

    },


    {
        img:"/images/Sterility-Mosaic.jpg",
        color: 'bg-green-100 text-green-700',
        title: 'Sterility Mosaic Virus',
        description: 'Leaves show mosaic patterns and plants fail to produce flowers or seeds, leading to yield loss.'
    },


    {
       img:"/images/groundnut-bud.jpg",
        color: 'bg-green-100 text-green-700',
        title: 'Groundnut Bud Necrosis Virus',
        description: 'Leaves show yellow spots and necrosis, buds dry up, and plant growth is severely affected.'

    },

    {
       img:"/images/ramularia.jpg",
        color: 'bg-green-100 text-green-700',
        title: 'Ramularia Leaf Spot',
        description: 'Small white to brown spots appear on leaves, which may enlarge and cause leaf damage.'
    },

]

export default function Library(){
    return (
  
        <section id="features" className="py-24 bg-white relative">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-green-50 blur-3xl -z-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Section header */}

        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-green-600 font-semibold text-sm uppercase tracking-widest"> Plant Health</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-green-950 mt-3 mb-4">
            Pests & Diseases
          </h2>
          <p className="text-gray-500 text-lg">
             Identify common crop pests and diseases early to protect your plants and improve yield with smart detection.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Librarydata.map(({ img: img, color, title, description, }, i) => (
            <div
              key={i}
              className="card-hover group p-8 rounded-3xl border border-gray-100 bg-white shadow-sm hover:border-green-200"
            >
              

              {/* Content */}
              <h3 className="font-display text-xl font-bold text-gray-900 mb-3">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{description}</p>

            <img 
          src={img} 
        alt={title} 
      className="w-full h-40 object-cover rounded-xl mb-4"
        />
            </div>
          ))}
        </div>
      </div>
        </section>
    
    )
};   


