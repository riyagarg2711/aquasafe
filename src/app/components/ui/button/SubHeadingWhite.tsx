import Image from "next/image";
import waveLine from "../../../../../public/icons/wave-line-white.svg";

type SectionHeading = {
  text: string;
  center?: boolean;
};

const SubHeadingWhite = ({ text, center }: SectionHeading) => {
  return (
    <>
      <Image
        src={waveLine}
        alt="heading line"
        className={`${center ? "max-lg:mx-auto" : ""} pb-2`}
        width={80}
      />
      <h2 className="text-4xl font-roboto font-bold text-white max-lg:text-2xl">
        {text}
      </h2>
    </>
  );
};

export default SubHeadingWhite;
