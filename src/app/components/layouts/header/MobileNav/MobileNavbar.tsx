"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

import hamburger from "../../../../../../public/icons/hamburger.svg";
import MenuContent from "./MenuContent";
import MobileContactInfo from "./MobileContactInfo";
import MobileMenuLogo from "./MobileMenuLogo";
import useClickOutside from "@/app/customHooks/useClickOutside";

const MobileNavbar = () => {
  const [open, setOpen] = useState<boolean>(false);
  const { dropdownRef } = useClickOutside(() => setOpen(false));

  // Prevent scroll when menu is open
  useEffect(() => {
    document.body.classList.toggle("main-content", open);
    return () => document.body.classList.remove("main-content");
  }, [open]);

  return (
    <div className="lg:hidden pl-4">
      <Image
        src={hamburger}
        alt="Open Navbar"
        width={30}
        height={30}
        onClick={() => setOpen(true)}
      />
      <AnimatePresence>
        {open && (
          <motion.nav
            ref={dropdownRef}
            key="mobile-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              bounce: 0.3, // Controls how much it bounces at the end
              duration: 0.6, // Total time
              stiffness: 100, // Higher = snappier
              damping: 15, // Lower = more oscillation
            }}
            className="fixed top-0 right-0 bg-primary z-[999] h-screen w-3/4 px-4 py-6 shadow-lg text-white overflow-scroll"
          >
            <MobileMenuLogo />
            <X
              className="text-white absolute right-8 top-6 text-4xl"
              size={30}
              onClick={() => setOpen(false)}
            />
            <MenuContent open={open} setOpen={setOpen} />
            <MobileContactInfo />
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileNavbar;
