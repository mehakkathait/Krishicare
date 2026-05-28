// import React from "react";

// const About = () => {
//   return (
//     <>
//       <div className="bg-gradient-to-b from-green-50 to-white min-h-screen px-6 py-12">

//         <div className="max-w-4xl mx-auto text-center">

//           {/* Heading */}
//           <h1 className="text-4xl md:text-5xl font-extrabold text-green-700 mt-9">
//             Empowering Farmers with Smart Agriculture
//           </h1>

//           {/* Paragraph */}
//           <p className="text-lg md:text-xl text-gray-600 mt-10">
//             At <span className="font-semibold text-green-600">KrishiCare</span>, we aim to transform traditional farming into smart farming by combining
//             technology, data, and innovation.
//           </p>

//           {/* Button */}
//           {/* <button className="text-white bg-green-600 px-8 py-3 rounded-full font-semibold shadow-md hover:bg-green-700 hover:shadow-xl hover:scale-105 transition duration-300 mt-9">
//             Join Our Mission
//           </button> */}

//           {/* Core Values */}
//           <h2 className="text-3xl font-bold text-green-700 mb-6 mt-6">
//             Core Values
//           </h2>

//           {/* Grid */}
//           <div className="grid md:grid-cols-2 gap-8 text-left  hover:shadow-xl hover:scale-105 transition duration-300 ">
           

//             {/* Card 1 */}
//             <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
//               <h3 className="text-xl font-semibold text-green-600 mb-2">Focus</h3>
//               <p className="text-gray-600">
//                 We focus on delivering simple and effective solutions that directly benefit farmers.
//               </p>
//             </div>

//             {/* Card 2 */}
//             <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
//               <h3 className="text-xl font-semibold text-green-600 mb-2">Innovation</h3>
//               <p className="text-gray-600">
//                 We bring modern technology and smart ideas to improve farming practices.
//               </p>
//             </div>

//             {/* Card 3 */}
//             <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
//               <h3 className="text-xl font-semibold text-green-600 mb-2">Care</h3>
//               <p className="text-gray-600">
//                 We care about farmers, their livelihoods, and the environment.
//               </p>
//             </div>

//             {/* Card 4 */}
//             <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
//               <h3 className="text-xl font-semibold text-green-600 mb-2">Enable</h3>
//               <p className="text-gray-600">
//                 We empower farmers with tools, knowledge, and support.
//               </p>
//             </div>

//             {/* Card 5 */}
//             <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition md:col-span-2">
//               <h3 className="text-xl font-semibold text-green-600 mb-2">Share</h3>
//               <p className="text-gray-600">
//                 We believe in sharing knowledge and building a strong farming community.
//               </p>
//             </div>

//           </div>

//         </div>

     

//       </div>
//     </>
//   );
// };

// export default About;

import React from "react";

const About = () => {
  return (
    <div className="bg-gradient-to-b from-green-50 to-white min-h-screen px-6 py-12">

      <div className="max-w-5xl mx-auto text-center">

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-green-700 mt-9">
          Empowering Farmers with Smart Agriculture
        </h1>

        {/* Intro */}
        <p className="text-lg md:text-xl text-gray-600 mt-8">
          At <span className="font-semibold text-green-600">KrishiCare</span>, 
          we aim to transform traditional farming into smart farming by combining 
          technology, data, and innovation.
        </p>

        {/* 🔥 Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-6 mt-12 text-left">

          {/* Mission */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 border border-green-100">
            <h3 className="text-2xl font-bold text-green-600 mb-3">
              🌱 Our Mission
            </h3>
            <p className="text-gray-600 leading-relaxed">
              To empower farmers with AI-driven tools that help detect crop diseases early, 
              improve productivity, and ensure sustainable farming practices.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 border border-green-100">
            <h3 className="text-2xl font-bold text-green-600 mb-3">
              🚀 Our Vision
            </h3>
            <p className="text-gray-600 leading-relaxed">
              To create a future where every farmer can access smart technology, 
              make better decisions, and achieve higher yields with confidence.
            </p>
          </div>

        </div>

        {/* 🔥 Core Values */}
        <h2 className="text-3xl font-bold text-green-700 mt-16 mb-6">
          Core Values
        </h2>

        <div className="grid md:grid-cols-2 gap-8 text-left">

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-green-600 mb-2">Focus</h3>
            <p className="text-gray-600">
              We focus on delivering simple and effective solutions for farmers.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-green-600 mb-2">Innovation</h3>
            <p className="text-gray-600">
              We bring modern technology and smart ideas into agriculture.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-green-600 mb-2">Care</h3>
            <p className="text-gray-600">
              We care deeply about farmers, their livelihoods, and nature.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-green-600 mb-2">Enable</h3>
            <p className="text-gray-600">
              We empower farmers with tools, knowledge, and support.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition md:col-span-2">
            <h3 className="text-xl font-semibold text-green-600 mb-2">Share</h3>
            <p className="text-gray-600">
              We believe in sharing knowledge and building a strong farming community.
            </p>
          </div>

        </div>

        

      </div>
    </div>
  );
};

export default About;