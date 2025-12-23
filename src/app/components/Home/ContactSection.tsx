import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

import SecondaryButton from "../ui/button/SecondaryButton";
import curveBg from "../../../../public/icons/curves bg.svg";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      className="bg-primary text-center py-10 lg:py-18 relative overflow-hidden"
      ref={ref}
    >
      <Image src={curveBg} alt="Curve lines" fill objectFit="cover" />

      <motion.h2
        className="text-4xl font-roboto font-bold text-white capitalize leading-14 relative z-10 max-lg:text-2xl max-lg:leading-10"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Get in touch to speak with one of <br /> our representatives
      </motion.h2>

      <motion.div
        className="flex justify-center pt-8 relative z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.3 }}
        whileHover={{ scale: 1.05 }}
      >
        <SecondaryButton text="Contact Us" url="/contact-us" icon={true} />
      </motion.div>
    </section>
  );
};

export default ContactSection;
