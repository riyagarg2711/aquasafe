"use client";
import { useEffect, useState } from "react";
import HeaderTopBar from "./HeaderTopBar";
import HeaderLogo from "./HeaderLogo";
import Navbar from "./Navbar";
import HeaderSearch from "./HeaderSearch";
import MobileNavbar from "./MobileNav/MobileNavbar";

const Header = () => {
  const [showFixed, setShowFixed] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setShowFixed(scrollY < 10); // Only fix header if at very top
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header>
      <HeaderTopBar />
      <div
        className={`py-4 text-black w-full transition-all duration-500 shadow-md bg-white ${
          showFixed ? "" : "fixed top-0 z-[999] py-6"
        }`}
      >
        <div className="container flex justify-between items-center">
          <HeaderLogo />
          <div className="flex items-center">
            <Navbar />
            <HeaderSearch />
            <MobileNavbar />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
