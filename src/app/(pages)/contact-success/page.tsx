"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import successImage from "../../../../public/icons/successImage.svg";
import PrimaryButton from "@/app/components/ui/button/PrimaryButton";
import { MoveRight } from "lucide-react";

export default function ContactSuccessPage() {
  const router = useRouter();

  useEffect(() => {
    const submitted = sessionStorage.getItem("formSubmitted");

    if (submitted !== "true") {
      router.replace("/contact"); // redirect if accessed directly
      return; // stop further execution
    }

    const timer = setTimeout(() => {
      sessionStorage.removeItem("formSubmitted");
      console.log("formSubmitted removed from sessionStorage");
    }, 3000); // 3 seconds delay

    return () => clearTimeout(timer); // cleanup on unmount
  }, [router]);

  return (
    <div className="p-8 text-center bg-blue100 py-10 md:py-20">
      <Image src={successImage} alt="Thank You" className="mx-auto" />
      <h1 className="text-xl md:text-4xl font-semibold text-primary pt-4">
        Thank you for getting in touch !
      </h1>
      <p className="mt-4 max-w-xl mx-auto pb-6 text-primary">
        Your Massage has been received, and Our team will be in touch with you
        shortly. In the meantime, feel free to explore.
      </p>
      <PrimaryButton
        text="Go To Home"
        bApply
        url="/"
        icon={<MoveRight size={23} />}
      />
    </div>
  );
}
