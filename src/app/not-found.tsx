import Image from "next/image";
import notFOundImg from "../../public/icons/Not Found.svg";
import PrimaryButton from "./components/ui/button/PrimaryButton";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center text-center px-4 py-20 bg-[#EBF1F5]">
      <Image src={notFOundImg} alt="Not Found" width={300} height={300} />
      <h1 className="text-primary text-4xl py-6 font-roboto font-bold">
        Sorry, The Page Not Found.
      </h1>
      <p className="text-primary max-w-xl pb-6 font-poppins">
        The page you are looking is not available or has been removed. Try going
        to Home page by using the button below.
      </p>
      <PrimaryButton
        url="/"
        text="Go to Home"
        bApply={true}
      />
    </div>
  );
}
