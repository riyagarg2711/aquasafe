import Link from "next/link";
import { MoveRight } from "lucide-react";

type SecondaryButton = {
  text: string;
  icon?: boolean | null;
  url: string;
};

const SecondaryButton = ({ text, icon, url }: SecondaryButton) => {
  if (!url) {
    return null;
  }
  return (
    <Link
      href={url}
      className="bg-white group text-black py-2 px-3 rounded-lg inline-flex item-center hover:text-secondary transition duration-300 cursor-pointer gap-2 font-medium"
    >
      <span>{text}</span>
      {icon && (
        <span className="flex items-center">
          <MoveRight size={23} />
        </span>
      )}
    </Link>
  );
};

export default SecondaryButton;
