// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { Toaster } from "react-hot-toast";

// import Navbar from "./navigation/Navbar";
// import Footer from "./navigation/Footer";

// import Home from "./component/Home";
// import Library from "./component/Library";
// import Guidence from "./component/Guidence";
// import About from "./component/About";
// import Disease from "./component/Disease";
// import Solution from "./Dashboard/Solution";
// import Dashboard from "./Dashboard/Dashboard";
// import Upload from "./Dashboard/Upload";
// import History from "./Dashboard/History";
// import Signup from "./component/Signup";
// import Login from "./component/Login";
// import Chatbot from "./component/Chatbot";

// function App() {
//   return (
//     <>
//       <Toaster position="top-center" />

//       <Router>
//         <Routes>

//           <Route path="/" element={<Home />} />
//           <Route path="/library" element={<Library />} />
//         <Route path="/guidance" element={<Guidence />} />
//          <Route path="/about" element={<About />} />
//          <Route path="/disease" element={<Disease />} />
//            <Route path="/solution" element={<Solution />} />
//             <Route path="/signup" element={<Signup />} />
//             <Route path="/login" element={<Login />} />
//            <Route path="/chatbot" element={<Chatbot />} />

//         </Routes>
//          {location.pathname !== "/chatbot" && <Footer />}
//        <Footer />
//       </Router>
//     </div>
//     </>
//   )
// }

// export default App;



import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// import ScrollToTop from "./component/ScrollToTop";
import Navbar from "./navigation/Navbar";
import Footer from "./navigation/Footer";

import Home from "./component/Home";
import Library from "./component/Library";
import Guidence from "./component/Guidence";
import About from "./component/About";
import Disease from "./component/Disease";
// import Solution from "./Dashboard/Solution";
import Dashboard from "./Dashboard/Dashboard";
import Upload from "./Dashboard/Upload";
import History from "./Dashboard/History";
import Signup from "./component/Signup";
import Login from "./component/Login";
import Chatbot from "./component/Chatbot";

function App() {
  return (
    <>
      <Toaster position="top-center" />

      <Router>
        <Routes>

          {/* Pages WITH Navbar/Footer */}
          <Route path="/" element={<><Navbar /><Home /><Footer /></>} />
          <Route path="/library" element={<><Navbar /><Library /><Footer /></>} />
          <Route path="/guidance" element={<><Navbar /><Guidence /><Footer /></>} />
          <Route path="/about" element={<><Navbar /><About /><Footer /></>} />
          <Route path="/disease" element={<><Navbar /><Disease /><Footer /></>} />
          {/* <Route path="/solution" element={<><Solution /></>} /> */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/history" element={<History />} />
          <Route path="/signup" element={<><Navbar /><Signup /><Footer /></>} />
          <Route path="/login" element={<><Navbar /><Login /><Footer /></>} />

          {/* Chatbot WITHOUT Navbar/Footer */}
          <Route path="/chatbot" element={<Chatbot />} />

        </Routes>
      </Router>
    </>
  );
}

export default App;