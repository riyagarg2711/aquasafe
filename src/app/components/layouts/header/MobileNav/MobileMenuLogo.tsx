import Image from "next/image";
import logo from "../../../../../../public/icons/white-logo.svg";
import Link from "next/link";

const MobileMenuLogo = () => {
  return (
    <Link href="/">
      <Image src={logo} priority alt="Aqua Safe Technologies Logo" width={150} height={150} />
    </Link>
  );
};

export default MobileMenuLogo;
