import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import { mobileMenuList } from "@/app/utils/menuList";

type MenuContentType = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const MenuContent = ({ open, setOpen }: MenuContentType) => {
  const [activeSubmenu, setActiveSubmenu] = useState<number | null>(null);

  const toggleSubmenu = (index: number) => {
    setActiveSubmenu((prev) => (prev === index ? null : index));
  };
  return (
    <ul className="font-poppins text-lg mt-4">
      {mobileMenuList.map((menu, id) => {
        const isActive = activeSubmenu === id;
        return (
          <li
            key={id}
            className={`py-2 border-b border-secondary ${
              isActive ? "text-secondary font-semibold" : ""
            }`}
          >
            {menu.link ? (
              <Link href={menu.link} onClick={() => setOpen(false)}>
                {menu.name}
              </Link>
            ) : (
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => toggleSubmenu(id)}
              >
                <span>{menu.name}</span>
                {menu.submenu && (isActive ? <ChevronUp /> : <ChevronDown />)}
              </div>
            )}

            {/* Submenu */}
            <AnimatePresence>
              {menu.submenu && isActive && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden space-y-1 p-2 mt-2 bg-white text-black100"
                >
                  {menu.submenu.map((submenu, subId) => (
                    <li
                      key={subId}
                      className="border-b border-blueLight200 last:border-0 p-1 text-sm"
                    >
                      <Link
                        href={submenu.link}
                        className="text-base"
                        onClick={() => setOpen(false)}
                      >
                        {submenu.name}
                      </Link>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
};

export default MenuContent;
