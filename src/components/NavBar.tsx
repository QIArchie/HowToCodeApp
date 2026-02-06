//import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

export default function NavBar({ show }: { show: boolean }) {
  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: show ? 0 : -300 }}
      transition={{ type: "tween", stiffness: 300 }}
      className="fixed top-0 left-0 h-full w-64 bg-gray-800 text-white shadow-lg z-40"
      style={{ zIndex: 40 }}
    >
      <div className="p-12"></div>
      <div className="text-xl font-bold px-6">Navigation</div>
      <ul className="px-6 space-y-4">
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `text-sm text-muted-foreground hover:text-foreground ${isActive ? "text-foreground font-medium" : ""}`
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/setup"
            className={({ isActive }) =>
              `text-sm text-muted-foreground hover:text-foreground ${isActive ? "text-foreground font-medium" : ""}`
            }
          >
            Setup
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/docs"
            className={({ isActive }) =>
              `text-sm text-muted-foreground hover:text-foreground ${isActive ? "text-foreground font-medium" : ""}`
            }
          >
            Docs
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `text-sm text-muted-foreground hover:text-foreground ${isActive ? "text-foreground font-medium" : ""}`
            }
          >
            About
          </NavLink>
        </li>
      </ul>
    </motion.div>
  );
}
