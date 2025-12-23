"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const FaqHeader = () => {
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
          Frequently Asked Questions
        </motion.h1>
      </section>
      <section className="container pt-6 lg:pt-10 lg:pb-4">
        <motion.p
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          Welcome to the <strong>AquaSafe Technologies FAQ</strong> section.
          Here you'll find answers to common questions about our products,
          installation process, safety systems, and services. If you have a
          question not listed here, feel free to contact our support team.
          Products & Technology
        </motion.p>
      </section>
    </>
  );
};

export default FaqHeader;
