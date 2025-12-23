"use client";
import { useEffect, useState } from "react";
import { MoveUp } from "lucide-react";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when user scrolls down
  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 200);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // smooth scrolling
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed rounded-full cursor-pointer bottom-6 right-6 p-3 w-12 h-12 flex items-center justify-center gradient50 text-white shadow-md transition-opacity duration-300 z-[9999] ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      aria-label="Scroll to top"
    >
      <MoveUp size={28} className="text-white" />
    </button>
  );
};

export default ScrollToTop;
