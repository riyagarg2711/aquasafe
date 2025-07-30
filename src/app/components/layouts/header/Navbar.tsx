import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { headerMenuList } from "@/app/utils/menuList";

const Navbar = () => {
  return (
    <nav className="mr-2">
      <ul className="flex space-x-6 font-poppins text-lg max-lg:hidden">
        {headerMenuList.map((menu, id) => (
          <li
            className="relative group p-2 block hover:text-secondary transition-all cursor-pointer filterHover"
            key={id}
          >
            {menu.link ? (
              <Link href={menu.link} className="flex items-center">
                {menu.name}
                {menu.submenu && (
                  <ChevronDown size={25} className="headerArrow" />
                )}
              </Link>
            ) : (
              <span className="flex items-center">
                {menu.name}
                {menu.submenu && (
                  <ChevronDown size={25} className="headerArrow" />
                )}
              </span>
            )}
            {menu.submenu && (
              <ul className="absolute left-0 top-full hidden min-w-[200px] space-y-1 bg-white p-2 shadow-lg group-hover:block z-50 border-gray-200 border rounded-b-2xl transition-all duration-500">
                {menu.submenu.map((submenu, subId) => (
                  <li
                    key={subId}
                    className="text-black hover:text-secondary transition-all border-b border-[#00c2e957] last:border-0 p-1"
                  >
                    <Link href={submenu.link} className="text-base">
                      {submenu.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
