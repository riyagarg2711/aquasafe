"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ProductHeader = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <>
      <section
        className="bg-[url('/images/product-bg.jpg')] py-20 lg:py-30 bg-cover bg-center overlayBg"
        ref={ref}
      >
        <motion.h1
          className="h1WhiteCenter relative font-roboto"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Our Products
        </motion.h1>
      </section>

      <section className="container pt-6 max-lg:pb-0 lg:py-10">
        <motion.p
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          Engineered for excellence — <strong>AquaSafe Technologies</strong> offers a full line of advanced
          safety and monitoring products tailored for water treatment
          facilities. Discover our core offerings:
        </motion.p>
      </section>
    </>
  );
};

export default ProductHeader;
