//import React, { useState } from "react";
import { Menu } from "lucide-react";

export default function TopBar({ onHamburgerClick }: { onHamburgerClick: () => void }) {
  return (
    <div className="w-full h-12 flex items-center bg-gray-700 dark:bg-gray-900 shadow-md px-6 fixed top-0 left-0 z-50">
      <button
        className="flex items-center justify-center w-12 h-12 rounded hover:bg-gray-200 dark:hover:bg-gray-800 transition"
        onClick={onHamburgerClick}
        aria-label="Toggle navigation"
        style={{ zIndex: 50 }}
        
      >
        <Menu size={32} color="#fff" />
      </button>
      {/* You can add more content to the top bar here if needed */}
    </div>
  );
}
