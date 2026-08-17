import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FiGrid, FiUsers, FiHome, FiMenu as FiFood, FiShoppingBag, FiCreditCard, FiLogOut } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/admin/dashboard", label: "Dashboard", icon: <FiGrid /> },
  { to: "/admin/users", label: "Users", icon: <FiUsers /> },
  { to: "/admin/restaurants", label: "Restaurants", icon: <FiHome /> },
  { to: "/admin/menu", label: "Menu", icon: <FiFood /> },
  { to: "/admin/orders", label: "Orders", icon: <FiShoppingBag /> },
  { to: "/admin/payments", label: "Payments", icon: <FiCreditCard /> },
];

const AdminLayout = ({ children }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      <aside className="w-60 bg-secondary text-gray-200 flex flex-col shrink-0">
        <div className="p-5 text-xl font-bold text-white border-b border-gray-700">🍔 FoodHub Admin</div>
        <nav className="flex-1 p-3 space-y-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                  isActive ? "bg-primary text-white" : "hover:bg-gray-700"
                }`
              }
            >
              {l.icon} {l.label}
            </NavLink>
          ))}
        </nav>
        <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 m-3 rounded-xl text-sm hover:bg-gray-700">
          <FiLogOut /> Logout
        </button>
      </aside>
      <main className="flex-1 p-6 overflow-x-auto">{children}</main>
    </div>
  );
};

export default AdminLayout;
