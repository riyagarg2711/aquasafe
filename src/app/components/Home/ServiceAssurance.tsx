"use client";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

import vehicle from "../../../../public/icons/vehicle.svg";
import userIcon from "../../../../public/icons/user icon.svg";
import checksCircle from "../../../../public/icons/checks circle.svg";

const features = [
  {
    icon: checksCircle,
    title: "100% Genuine",
    desc: "We guarantee original and certified components in every installation.",
  },
  {
    icon: vehicle,
    title: "On Time Delivery",
    desc: "Timely installation and service delivery to ensure uninterrupted water safety.",
  },
  {
    icon: userIcon,
    title: "24/7 Support",
    desc: "Our team is available around the clock to assist with any system issues or queries.",
  },
];

const ServiceAssurance = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-18 max-lg:py-10" ref={ref}>
      <div className="md:flex max-w-4xl mx-auto text-center text-primary">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="md:w-1/3 px-4 group max-lg:pb-10 max-lg:last:pb-0"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: index * 0.2, // stagger animation
              ease: "easeOut",
            }}
          >
            <div className="bg-[#0438734D] rounded-full max-lg:w-30 max-lg:h-30 w-40 h-40 mx-auto flex items-center justify-center group-hover:scale-110 transform transition-transform duration-500">
              <Image
                src={feature.icon}
                alt={feature.title}
                className="max-lg:w-20 max-lg:h-20"
              />
            </div>
            <h2 className="font-roboto font-semibold pt-5 text-lg lg:text-xl">
              {feature.title}
            </h2>
            <p className="text-base max-lg:max-w-[300px] max-lg:mx-auto">
              {feature.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServiceAssurance;
