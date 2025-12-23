import Image from "next/image";
import logo from "../../../../../public/icons/logo.svg";
import Link from "next/link";

const FooterLogo = () => {
  return (
    <div className="md:w-1/2 lg:w-1/4">
      <Link href="/">
        <Image src={logo} priority alt="Aqua Safe Technologies Logo" />
      </Link>
      <p className="max-w-64 pt-4">
        Trusted experts in water treatment safety equipment—ensuring clean, safe
        water with reliable monitoring and chlorination.
      </p>
    </div>
  );
};

export default FooterLogo;
