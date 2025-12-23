"use client";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MoveRight } from "lucide-react";
import vectorBg from "../../../../public/icons/backgroundVector.svg";

import SubHeadingBlack from "../ui/button/SubHeadingBlack";
import PrimaryButton from "../ui/button/PrimaryButton";
import homeAbout from "../../../../public/images/home-about.jpg";

const DecorativeLines = () => (
  <>
    <div className="bg-secondary w-3 h-30 absolute left-0 bottom-30" />
    <div className="bg-blueNavy w-3 h-30 absolute left-0 bottom-0" />
    <div className="bg-secondary w-30 h-3 absolute left-30 bottom-0" />
    <div className="bg-blueNavy w-30 h-3 absolute left-0 bottom-0" />
  </>
);

const OverviewSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section className="py-14 max-lg:py-10 relative" ref={ref}>
      <Image
        src={vectorBg}
        alt="vector"
        className="absolute right-0 bottom-0"
      />
      <div className="container lg:flex lg:gap-2 xl:gap-4 items-center">
        {/* Image Section */}
        <motion.div
          className="lg:w-1/2"
          initial={{ x: -100, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="relative p-4">
            <Image src={homeAbout} alt="About Us" className="w-full" />
            <DecorativeLines />
          </div>
        </motion.div>

        {/* Text Section */}
        <motion.div
          className="lg:w-1/2 max-lg:pt-10"
          initial={{ x: 100, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <SubHeadingBlack text="About Us" />
          <div className="py-4 space-y-4 text-gray-700">
            <p>
              At <strong>AquaSafe Technologies</strong>, we specialize in
              designing and manufacturing advanced water treatment safety
              equipment. Our solutions are built to deliver
              <strong>
                {" "}
                accurate monitoring, reliable chlorination, and robust safety
                control
              </strong>
              , helping water treatment facilities operate with maximum safety,
              compliance, and efficiency.
            </p>
            <p>
              From small rural stations to large municipal plants, AquaSafe
              Technologies products are trusted for their performance,
              durability, and ease of integration—ensuring safe, clean water
              delivery without compromising operator safety.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
              delay: 0.5,
            }}
          >
            <PrimaryButton
              text="More About"
              bApply
              url="/about-us"
              icon={<MoveRight size={23} />}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default OverviewSection;
