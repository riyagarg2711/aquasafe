"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const AboutHeader = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <>
      <section
        className="bg-[url('/images/about-bg.jpg')] py-20 lg:py-30 bg-cover bg-center overlayBg"
        ref={ref}
      >
        <motion.h1
          className="h1WhiteCenter relative font-roboto"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          About Us{" "}
        </motion.h1>
      </section>
    </>
  );
};

export default AboutHeader;
