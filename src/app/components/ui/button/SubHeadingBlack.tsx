import Image from "next/image";
import waveLine from "../../../../../public/icons/wave line.svg";

type SectionHeading = {
  text: string;
  center?: boolean;
};

const SubHeadingBlack = ({ text, center }: SectionHeading) => {
  return (
    <>
      <Image
        src={waveLine}
        alt="heading line"
        className={`${center ? "mx-auto" : ""} pb-2`}
        width={80}
      />
      <h2 className={`text-4xl font-roboto font-bold text-black-100 max-lg:text-2xl ${center ? "text-center" : ""}`}>
        {text}
      </h2>
    </>
  );
};

export default SubHeadingBlack;
