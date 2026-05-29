import Sidebar from "../Dashboard/Sidebar"; // ✅ FIXED

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen">
      <Sidebar />
      <div className="lg:ml-64 w-full p-6 md:p-8 bg-gradient-to-br from-green-50 to-emerald-100 min-h-screen">
        {children}
      </div>
    </div>
  );
};

export default Layout;