import Image from "next/image";
import logo from "../../../../../public/icons/logo black.svg";
import Link from "next/link";

const HeaderLogo = () => {
  return (
    <Link href="/">
      <Image src={logo} priority alt="Aqua Safe Technologies Logo" />
    </Link>
  );
};

export default HeaderLogo;
