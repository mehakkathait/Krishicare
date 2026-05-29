import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const Sidebar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [showConfirm, setShowConfirm] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const menu = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Upload", path: "/upload" },
    { name: "History", path: "/history" },
  ];

  // LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <div className="lg:hidden bg-white shadow-sm p-4 flex items-center justify-between">
        <h1 className="text-lg font-bold text-green-700">🌿 KrishiCare</h1>
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
        >
          {showMenu ? "Close" : "Menu"}
        </button>
      </div>

      <div className={`fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-lg p-5 transform transition-transform duration-300 ease-in-out ${showMenu ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:shadow-none lg:block`}>
        <div className="flex flex-col justify-between h-full">
          <div>
            <h1 className="text-xl font-bold text-green-700 mb-8 hidden lg:block">
              🌿 KrishiCare
            </h1>

            {menu.map((item, i) => (
              <Link
                key={i}
                to={item.path}
                onClick={() => setShowMenu(false)}
                className={`block p-3 rounded-lg mb-3 ${
                  pathname === item.path
                    ? "bg-green-100 text-green-700"
                    : "hover:bg-gray-100"
                }`}
              >
                {item.icon} {item.name}
              </Link>
            ))}
          </div>

          <button
            onClick={() => {
              setShowConfirm(true);
              setShowMenu(false);
            }}
            className="bg-red-50 text-red-600 hover:bg-red-100 p-3 rounded-lg text-center"
          >
            Logout
          </button>
        </div>
      </div>

      {/* CONFIRMATION MODAL */}
      {showConfirm && (
        <div className="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-80 text-center">
            <h2 className="text-lg font-semibold mb-3">Are you sure?</h2>
            <p className="text-sm text-gray-500 mb-6">
              Do you really want to logout?
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200"
              >
                Cancel
              </button>

              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;