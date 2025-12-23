import { MoveRight } from "lucide-react";
import Link from "next/link";

type OutlinePrimaryButton = {
  text: string;
  icon?: boolean | null;
  url: string;
};

const OutlinePrimaryButton = ({ text, icon, url }: OutlinePrimaryButton) => {
  if (!url) {
    return null;
  }
  return (
    <Link
      href={url}
      className="bg-white group text-black100 border-1 border-secondary hover:bg-secondary filterHover py-2 px-3 rounded-lg flex item-center hover:text-white transition duration-300 cursor-pointer gap-2 font-medium"
    >
      <span>{text}</span>
      {icon ? <MoveRight size={28} className="text-black100 group-hover:text-secondary" /> : null}
    </Link>
  );
};

export default OutlinePrimaryButton;
