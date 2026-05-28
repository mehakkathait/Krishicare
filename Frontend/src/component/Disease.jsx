// import React from "react";

// const Disease = () => {
//   return (
//     <>
//       <div className="bg-white-900 py-12 mt-7">

//                {/* SECTION HEADER */}
//         <div className="text-center max-w-2xl mx-auto mb-10 px-4">
//           <h1 className="text-3xl sm:text-4xl font-extrabold text-green-600">
//             Disease Solutions
//           </h1>
//           <p className="text-gray-500 mt-4 text-sm sm:text-base leading-relaxed">
//             Discover effective and practical solutions to protect your crops from
//             common pests and diseases. Follow these smart farming techniques to
//             improve plant health and increase yield.
//           </p>
//         </div>


//         {/* STEP 1 */}
//         <div className="flex justify-around items-center mt-8 px-10 gap-6">

//   <img
//     src="/images/stink-bugs-on-maize,-millet-and-sorghum-sorghum-.jpg"
//     alt="Stink Bugs"
//     className="w-56 h-[350px] object-cover rounded-xl shadow-lg transition hover:scale-105"
//   />

//   <div className="w-[50%]">
//     <h1 className="text-black text-xl font-bold">
//       Stink Bugs on Maize and Sorghum
//     </h1>

//     <p className="text-gray-500 mt-2 text-sm leading-relaxed">
//      "Regularly monitor the crop for stink bug presence and early signs of damage. Use recommended insecticides to control the pest population effectively. Maintain proper field hygiene and encourage natural predators."
//     </p>
//   </div>

// </div>

//         {/* STEP 2 */}
//         <div className="flex justify-around items-center gap-0.1 mt-12 px-10">

//           <div className="w-[50%]">
//             <h1 className="text-black text-2xl font-bold">
//               Scarab Beetles / White Grubs
//             </h1>

//             <p className="text-gray-500 mt-4 leading-relaxed">
//              Apply neem cake, use flood irrigation, install light traps, do deep ploughing, and encourage birds to control white grubs.
//             </p>
//           </div>

//           <img
//             src=" /images/scarab-Beetles.jpeg"
//             alt="AI Detection"
//             className="w-56 h-[350px] object-cover rounded-xl shadow-lg transition hover:scale-105"
//           />
//         </div>

//         {/* STEP 3 */}
//         <div className="flex justify-around  items-center  mt-12 px-10 gap-0.1">
//           <img
//             src="/images/sorghum-rust.jpeg"
//             alt="Treatment"
//             className="w-56 h-[350px] object-cover rounded-xl shadow-lg transition hover:scale-105 "
//           />

//           <div className="w-[50%] ">
//             <h1 className="text-black text-2xl font-bold">
//               Rust of Sorghum
//             </h1>

//             <p className="text-gray-500 mt-4 leading-relaxed">
//              Use resistant varieties, apply fungicides like propiconazole, practice crop rotation, remove infected plants, maintain field hygiene, and ensure proper spacing for airflow
//             </p>
//           </div>
//         </div>

//          {/* STEP 4 */}
//         <div className="flex justify-around items-center gap-0.1 mt-12 px-10">

//           <div className="w-[50%]">
//             <h1 className="text-black text-2xl font-bold">
//             Wind Damage on Citrus
//             </h1>

//             <p className="text-gray-500 mt-4 leading-relaxed">
//             Use wind-resistant varieties, provide shelter like nets, avoid over-pruning, strengthen roots with proper care, harvest early during storms, and tie branches to prevent breakage.
//             </p>
//           </div>

//           <img
//             src="/images/wind- damage.jpeg"
//             alt="AI Detection"
//             className="w-56 h-[350px] object-cover rounded-xl shadow-lg transition hover:scale-105"
//           />
//         </div>

//        {/* STEP 5 */}
//         <div className="flex justify-around items-center mt-8 px-10 gap-6">

//   <img
//     src="/images/spotted-stemborer.jpeg"
//     alt="Stink Bugs"
//     className="w-56 h-[350px] object-cover rounded-xl shadow-lg transition hover:scale-105"
//   />

//   <div className="w-[50%]">
//     <h1 className="text-black text-xl font-bold">
//      Spotted Stemborer
//     </h1>

//     <p className="text-gray-500 mt-2 text-sm leading-relaxed">
//      Use pheromone and light traps, apply neem-based sprays, follow timely sowing, and practice intercropping to reduce pest attack
//     </p>
//   </div>
//   </div>

//    {/* STEP 6*/}
//         <div className="flex justify-around items-center gap-0.1 mt-12 px-10">

//           <div className="w-[50%]">
//             <h1 className="text-black text-2xl font-bold">
//            Powdery Scab
//             </h1>

//             <p className="text-gray-500 mt-4 leading-relaxed">
//           "Use disease-free seeds, improve soil drainage, maintain proper soil pH, avoid over-irrigation, and follow crop rotation.
//             </p>
//           </div>

//           <img
//             src="/images/Powdery-scab.png"
//             alt="AI Detection"
//             className="w-56 h-[350px] object-cover rounded-xl shadow-lg transition hover:scale-105"
//           />
//         </div>

//          {/* STEP 7 */}
//         <div className="flex justify-around  items-center  mt-12 px-10 gap-0.1">
//           <img
//             src="/images/sooty-mold.jpeg"
//             alt="Treatment"
//             className="w-56 h-[350px] object-cover rounded-xl shadow-lg transition hover:scale-105 "
//           />

//           <div className="w-[50%] ">
//             <h1 className="text-black text-2xl font-bold">
//             Sooty Mold
//             </h1>

//             <p className="text-gray-500 mt-4 leading-relaxed">
//              Control sap-sucking insects, wash leaves, apply neem or horticultural oil, improve sunlight exposure, and encourage beneficial insects."
//             </p>
//           </div>
//         </div>

//          {/* STEP 8 */}
//         <div className="flex justify-around items-center gap-0.1 mt-12 px-10">

//           <div className="w-[50%]">
//             <h1 className="text-black text-2xl font-bold">
//              Olive Fruit Fly
//             </h1>

//             <p className="text-gray-500 mt-4 leading-relaxed">
//             Use sterile insect technique, mass trapping, biological control, sticky traps for monitoring, and maintain orchard hygiene.
//             </p>
//           </div>

//           <img
//             src="/images/olive-fruit-fly.jpeg"
//             alt="AI Detection"
//             className="w-56 h-[350px] object-cover rounded-xl shadow-lg transition hover:scale-105"
//           />
//         </div>

//          {/* STEP 9*/}
//         <div className="flex justify-around items-center mt-8 px-10 gap-6">

//   <img
//     src="/images/sheath-rot-rice.png"
//     alt="Stink Bugs"
//     className="w-56 h-[350px] object-cover rounded-xl shadow-lg transition hover:scale-105"
//   />

//   <div className="w-[50%]">
//     <h1 className="text-black text-xl font-bold">
//    Sheath Rot of Rice
//     </h1>

//     <p className="text-gray-500 mt-2 text-sm leading-relaxed">
//      Treat seeds before sowing, use balanced fertilizers, improve drainage, apply silicon nutrients, and maintain proper plant spacing.
//     </p>
//   </div>
//   </div>

//   {/* STEP 10 */}
//         <div className="flex justify-around items-center gap-0.1 mt-12 px-10">

//           <div className="w-[50%]">
//             <h1 className="text-black text-2xl font-bold">
//              Sterility Mosaic Virus
//             </h1>

//             <p className="text-gray-500 mt-4 leading-relaxed">
//             "Remove infected plants, control mites, use resistant varieties, practice border cropping, and avoid ratooning.
//             </p>
//           </div>

//           <img
//             src="/images/Sterility-Mosaic.jpg"
//             alt="AI Detection"
//             className="w-56 h-[350px] object-cover rounded-xl shadow-lg transition hover:scale-105"
//           />
//         </div>

//         {/* STEP 11 */}
//         <div className="flex justify-around items-center mt-8 px-10 gap-6">

//   <img
//     src="/images/groundnut-bud.jpg"
//     alt="Stink Bugs"
//     className="w-56 h-[350px] object-cover rounded-xl shadow-lg transition hover:scale-105"
//   />

//   <div className="w-[50%]">
//     <h1 className="text-black text-xl font-bold">
//     Groundnut Bud Necrosis Virus
//     </h1>

//     <p className="text-gray-500 mt-2 text-sm leading-relaxed">
//      "Control thrips using neem or insecticides, use blue sticky traps, remove infected plants, practice intercropping, and follow proper sowing time.
//     </p>
//   </div>
//  </div>

//   {/* STEP 12 */}
//         <div className="flex justify-around items-center gap-0.1 mt-12 px-10">

//           <div className="w-[50%]">
//             <h1 className="text-black text-2xl font-bold">
//            Ramularia Leaf Spot
//             </h1>

//             <p className="text-gray-500 mt-4 leading-relaxed">
//             Reduce leaf wetness, apply silicon nutrients, use preventive fungicides, remove infected leaves, and maintain proper spacing for airflow.
//             </p>
//           </div>

//           <img
//             src="/images/ramularia.jpg"
//             alt="AI Detection"
//             className="w-56 h-[350px] object-cover rounded-xl shadow-lg transition hover:scale-105"
//           />
//         </div>

//       </div>
//     </>
//   );
// };

// export default Disease;        

import React, { useState } from "react";

const diseases = [
  {
    title: "Stink Bugs on Maize and Sorghum",
    img: "/images/stink-bugs-on-maize,-millet-and-sorghum-sorghum-.jpg",
    desc: "Regularly monitor the crop for stink bug presence and early signs of damage. Use recommended insecticides to control the pest population effectively. Maintain proper field hygiene and encourage natural predators.",
  },
  {
    title: "Scarab Beetles / White Grubs",
    img: "/images/scarab-Beetles.jpeg",
    desc: "Apply neem cake, use flood irrigation, install light traps, do deep ploughing, and encourage birds to control white grubs.",
  },
  {
    title: "Rust of Sorghum",
    img: "/images/sorghum-rust.jpeg",
    desc: "Use resistant varieties, apply fungicides like propiconazole, practice crop rotation, remove infected plants, maintain field hygiene, and ensure proper spacing for airflow.",
  },
  {
    title: "Wind Damage on Citrus",
    img: "/images/wind- damage.jpeg",
    desc: "Use wind-resistant varieties, provide shelter like nets, avoid over-pruning, strengthen roots with proper care, harvest early during storms, and tie branches to prevent breakage.",
  },
  {
    title: "Spotted Stemborer",
    img: "/images/spotted-stemborer.jpeg",
    desc: "Use pheromone and light traps, apply neem-based sprays, follow timely sowing, and practice intercropping to reduce pest attack.",
  },
  {
    title: "Powdery Scab",
    img: "/images/Powdery-scab.png",
    desc: "Use disease-free seeds, improve soil drainage, maintain proper soil pH, avoid over-irrigation, and follow crop rotation.",
  },
  {
    title: "Sooty Mold",
    img: "/images/sooty-mold.jpeg",
    desc: "Control sap-sucking insects, wash leaves, apply neem or horticultural oil, improve sunlight exposure, and encourage beneficial insects.",
  },
  {
    title: "Olive Fruit Fly",
    img: "/images/olive-fruit-fly.jpeg",
    desc: "Use sterile insect technique, mass trapping, biological control, sticky traps for monitoring, and maintain orchard hygiene.",
  },
  {
    title: "Sheath Rot of Rice",
    img: "/images/sheath-rot-rice.png",
    desc: "Treat seeds before sowing, use balanced fertilizers, improve drainage, apply silicon nutrients, and maintain proper plant spacing.",
  },
  {
    title: "Sterility Mosaic Virus",
    img: "/images/Sterility-Mosaic.jpg",
    desc: "Remove infected plants, control mites, use resistant varieties, practice border cropping, and avoid ratooning.",
  },
  {
    title: "Groundnut Bud Necrosis Virus",
    img: "/images/groundnut-bud.jpg",
    desc: "Control thrips using neem or insecticides, use blue sticky traps, remove infected plants, practice intercropping, and follow proper sowing time.",
  },
  {
    title: "Ramularia Leaf Spot",
    img: "/images/ramularia.jpg",
    desc: "Reduce leaf wetness, apply silicon nutrients, use preventive fungicides, remove infected leaves, and maintain proper spacing for airflow.",
  },
];

const Disease = () => {
  const [expanded, setExpanded] = useState({});

  const toggleReadMore = (index) => {
    setExpanded((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white via-green-50 to-white">

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-green-700">
          Disease Solutions
        </h1>
        <p className="text-gray-500 mt-3">
          Explore solutions to protect your crops and improve productivity.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {diseases.map((item, index) => {
          const isExpanded = expanded[index];

          return (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-md border border-green-100 overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-48 object-cover"
              />

              {/* Content */}
              <div className="p-5">
                <h2 className="text-lg font-bold text-gray-800 mb-2">
                  {item.title}
                </h2>

                <p className="text-sm text-gray-500 leading-relaxed">
                  {isExpanded
                    ? item.desc
                    : item.desc.slice(0, 90) + "..."}
                </p>

                <button
                  onClick={() => toggleReadMore(index)}
                  className="mt-3 text-green-600 font-semibold text-sm hover:underline"
                >
                  {isExpanded ? "See Less" : "See More"}
                </button>
              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
};

export default Disease;