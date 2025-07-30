"use client";
import Image from "next/image";
import abIcon1 from "../../../../public/icons/abicon1.svg";
import abIcon2 from "../../../../public/icons/abicon2.svg";
import abIcon3 from "../../../../public/icons/abicon3.svg";
import abIcon4 from "../../../../public/icons/abicon4.svg";
import abIcon5 from "../../../../public/icons/abicon5.svg";
import waveLine from "../../../../public/icons/wave line.svg";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: abIcon1,
    text: "Comprehensive safety systems for chlorine-based water treatment",
  },
  {
    icon: abIcon2,
    text: "Proven technology used across hundreds of installations",
  },
  {
    icon: abIcon3,
    text: "Custom solutions for any scale of operation.",
  },
  {
    icon: abIcon4,
    text: "Fast, expert installation and ongoing support ",
  },
  {
    icon: abIcon5,
    text: "Commitment to compliance and environmental responsibility.",
  },
];

const WhyChoose = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-12 lg:py-20 text-center container" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <Image
          src={waveLine}
          alt="heading line"
          className="pb-2 mx-auto"
          width={80}
        />
        <h2 className="font-roboto text-4xl font-bold text-black-100 max-lg:text-2xl">
          Why Choose <span className="text-secondary">AquaSafe Technologies?</span>
        </h2>
      </motion.div>

      <div className="flex pt-6 lg:pt-12 flex-wrap text-base">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="w-[20%] max-xl:w-1/3 p-2 max-lg:w-1/2 max-lg:mx-auto max-md:w-full"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.2 + index * 0.15,
              ease: "easeOut",
            }}
          >
            <div className="bg-white shadow-xl p-2 rounded-md h-full">
              <Image
                src={feature.icon}
                alt="Choose Aqua Safe"
                className="mx-auto bg-blue100 rounded-full p-3 w-22 h-22"
              />
              <p className="pt-4 max-lg:max-w-[300px] max-lg:mx-auto">
                {feature.text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default WhyChoose;
