"use client";
import React from "react";
import { useCountryStore } from "../services/store/useCountryStore";

const Footer = () => {
  const { mode } = useCountryStore();
  const isDark = mode === "dark";

  return (
    <footer
      className={`shadow-inner py-10 ${
        isDark ? "bg-gray-950 text-white" : "bg-white text-gray-800"
      }`}
    >
      <div className="px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left side: Brand name */}
        <h1 className="text-2xl font-bold">
          <span className="bg-gradient-to-r from-blue-500 to-green-500 bg-clip-text text-transparent">
            Explore
          </span>
          <span>{isDark ? "Country" : "Country"}</span>
        </h1>

        {/* Middle: Links */}
        <nav
          aria-label="Footer navigation"
          className={`flex flex-wrap justify-center gap-6 text-sm ${
            isDark ? "text-gray-400" : "text-gray-600"
          }`}
        >
          {["About", "Contact", "Privacy", "Terms"].map((item) => (
            <a
              key={item}
              href="#"
              className="hover:text-blue-500 transition"
              tabIndex={0}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Right side: Copyright */}
        <p
          className={`text-sm text-center md:text-right ${
            isDark ? "text-gray-500" : "text-gray-500"
          }`}
        >
          © {new Date().getFullYear()} ExploreCountry. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
