import Sidebar from "../Dashboard/Sidebar"; // ✅ FIXED

const Layout = ({ children }) => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 w-full p-8 bg-gradient-to-br from-green-50 to-emerald-100 min-h-screen">
        {children}
      </div>
    </div>
  );
};

export default Layout;