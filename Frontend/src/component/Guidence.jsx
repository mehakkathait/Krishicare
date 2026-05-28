import React from "react";

const Guidence = () => {
  return (
    <>
      <div className="bg-white-900 py-12 mt-7">

        <h1 className="text-3xl font-extrabold text-green-600 text-center">
          How it Works
        </h1>

        {/* STEP 1 */}
        <div className="flex justify-around items-center  mt-12 px-10  gap-0.1">
          <img
            src="/images/farmer-using-smartphone-stockcake.webp"
            alt="Capture"
            className="w-56 h-[350px] object-cover rounded-xl shadow-lg transition hover:scale-105"
          />

          <div className="w-[50%] h-[20%]">
            <h1 className="text-black text-2xl font-bold">
              Upload  Image
            </h1>

            <p className="text-gray-500 mt-4 leading-relaxed">
              Choose an image file from your device and click upload to proceed. 
             Use a clear and high-quality image for better results.
            </p>
          </div>
        </div>

        {/* STEP 2 */}
        <div className="flex justify-around items-center gap-0.1 mt-12 px-10">

          <div className="w-[50%]">
            <h1 className="text-black text-2xl font-bold">
              AI-Powered Disease Detection
            </h1>

            <p className="text-gray-500 mt-4 leading-relaxed">
              Wait for the loading icon while AI analyzes your image.
              After analysis, you will see the disease name,
              description, and helpful information links.
            </p>
          </div>

          <img
            src="/images/pddl-highlights-fig-1-bact-spot.jpg"
            alt="AI Detection"
            className="w-56 h-[350px] object-cover rounded-xl shadow-lg transition hover:scale-105"
          />
        </div>

        {/* STEP 3 */}
        <div className="flex justify-around  items-center  mt-12 px-10 gap-0.1">
          <img
            src="/images/featured_art_farmworkers_istock.webp"
            alt="Treatment"
            className="w-56 h-[350px] object-cover rounded-xl shadow-lg transition hover:scale-105 "
          />

          <div className="w-[50%] ">
            <h1 className="text-black text-2xl font-bold">
              Personalized Treatment Recommendations
            </h1>

            <p className="text-gray-500 mt-4 leading-relaxed">
              Get personalized treatment suggestions and nearby agrovets shops
              with contact details and location to help you act quickly.
            </p>
          </div>
        </div>

      </div>
    </>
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