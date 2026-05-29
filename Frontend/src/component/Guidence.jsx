import React from "react";

const Guidence = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-white via-green-50 to-white">
      <div className="max-w-6xl mx-auto px-6 space-y-20">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-green-700">
            How It Works
          </h1>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Follow simple steps to detect and treat crop diseases easily from your phone.
          </p>
        </div>

        <div className="grid gap-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="relative group overflow-hidden rounded-3xl shadow-xl">
              <img
                src="/images/farmer-using-smartphone-stockcake.webp"
                alt="Upload"
                className="w-full h-[320px] object-cover rounded-3xl transition duration-500 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 bg-green-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow">
                01
              </span>
            </div>
            <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-lg border border-green-100">
              <h2 className="text-2xl font-bold text-gray-800">Upload Image</h2>
              <p className="text-gray-500 mt-4 leading-relaxed">
                Select an image from your device and upload it. Make sure the picture is clear and well-lit for the best detection results.
              </p>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-lg border border-green-100 order-2 lg:order-1">
              <h2 className="text-2xl font-bold text-gray-800">AI Disease Detection</h2>
              <p className="text-gray-500 mt-4 leading-relaxed">
                Wait while AI analyzes your plant image. You will get the disease name, description, and next steps for treatment.
              </p>
            </div>
            <div className="relative group overflow-hidden rounded-3xl shadow-xl order-1 lg:order-2">
              <img
                src="/images/pddl-highlights-fig-1-bact-spot.jpg"
                alt="Detection"
                className="w-full h-[320px] object-cover rounded-3xl transition duration-500 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow">
                02
              </span>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="relative group overflow-hidden rounded-3xl shadow-xl">
              <img
                src="/images/featured_art_farmworkers_istock.webp"
                alt="Solution"
                className="w-full h-[320px] object-cover rounded-3xl transition duration-500 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 bg-green-700 text-white px-4 py-1 rounded-full text-sm font-bold shadow">
                03
              </span>
            </div>
            <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-lg border border-green-100">
              <h2 className="text-2xl font-bold text-gray-800">Get Treatment</h2>
              <p className="text-gray-500 mt-4 leading-relaxed">
                Receive simple and effective treatment guidance to protect your crops and improve yield.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guidence;

// import React from "react";

// const Guidence = () => {
//   return (
//     <section className="py-20 bg-gradient-to-b from-white via-green-50 to-white">

//       {/* Heading */}
//       <div className="text-center mb-16">
//         <h1 className="text-4xl font-extrabold text-green-700">
//           How It Works
//         </h1>
//         <p className="text-gray-500 mt-3">
//           Follow simple steps to detect and treat crop diseases easily
//         </p>
//       </div>

//       <div className="max-w-6xl mx-auto space-y-20 px-6">

//         {/* STEP 1 */}
//         <div className="grid md:grid-cols-2 gap-10 items-center">
          
//           {/* Image */}
//           <div className="relative group">
//             <img
//               src="/images/farmer-using-smartphone-stockcake.webp"
//               alt="Upload"
//               className="w-full h-[320px] object-cover rounded-3xl shadow-xl group-hover:scale-105 transition duration-500"
//             />
//             <span className="absolute top-4 left-4 bg-green-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow">
//               01
//             </span>
//           </div>

//           {/* Text */}
//           <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl shadow-lg border border-green-100">
//             <h2 className="text-2xl font-bold text-gray-800">
//               Upload Image
//             </h2>
//             <p className="text-gray-500 mt-4 leading-relaxed">
//               Select an image from your device and upload it. Make sure the image is clear and well-lit for accurate detection.
//             </p>
//           </div>
//         </div>

//         {/* STEP 2 */}
//         <div className="grid md:grid-cols-2 gap-10 items-center">
          
//           {/* Text */}
//           <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl shadow-lg border border-green-100 order-2 md:order-1">
//             <h2 className="text-2xl font-bold text-gray-800">
//               AI Disease Detection
//             </h2>
//             <p className="text-gray-500 mt-4 leading-relaxed">
//               Our AI analyzes your crop image and identifies the disease with accurate results and helpful information.
//             </p>
//           </div>

//           {/* Image */}
//           <div className="relative group order-1 md:order-2">
//             <img
//               src="/images/pddl-highlights-fig-1-bact-spot.jpg"
//               alt="Detection"
//               className="w-full h-[320px] object-cover rounded-3xl shadow-xl group-hover:scale-105 transition duration-500"
//             />
//             <span className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow">
//               02
//             </span>
//           </div>
//         </div>

//         {/* STEP 3 */}
//         <div className="grid md:grid-cols-2 gap-10 items-center">
          
//           {/* Image */}
//           <div className="relative group">
//             <img
//               src="/images/featured_art_farmworkers_istock.webp"
//               alt="Solution"
//               className="w-full h-[320px] object-cover rounded-3xl shadow-xl group-hover:scale-105 transition duration-500"
//             />
//             <span className="absolute top-4 left-4 bg-green-700 text-white px-4 py-1 rounded-full text-sm font-bold shadow">
//               03
//             </span>
//           </div>

//           {/* Text */}
//           <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl shadow-lg border border-green-100">
//             <h2 className="text-2xl font-bold text-gray-800">
//               Get Treatment
//             </h2>
//             <p className="text-gray-500 mt-4 leading-relaxed">
//               Receive simple and effective treatment suggestions to protect your crops and improve productivity.
//             </p>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Guidence;