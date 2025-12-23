import Link from "next/link";
import { MoveRight } from "lucide-react";
import { ReactNode } from "react";

type PrimaryButtonProps = {
  text: string;
  icon?: ReactNode;
  bApply?: boolean;
  url: string;
};

const PrimaryButton = ({
  text,
  icon,
  bApply = false,
  url,
}: PrimaryButtonProps) => {
  if (!url) {
    return null;
  }
  return (
    <Link
      className={`bg-secondary inline-flex items-center text-white py-2 px-3 rounded-lg item-center hover:bg-white hover:text-secondary transition-all duration-300 cursor-pointer font-medium ${
        bApply ? "border-secondary border-1" : ""
      }`}
      href={url}
    >
      <span>{text}</span>
      {icon && <span className="ml-2">{icon}</span>}
    </Link>
  );
};

export default PrimaryButton;
