"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const OurMission = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 bg-blue100 max-lg:py-10" ref={ref}>
      <div className="container lg:flex items-center">
        {/* Heading */}
        <motion.div
          className="lg:w-1/4"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-secondary font-roboto text-4xl font-bold max-lg:text-2xl max-lg:text-center max-lg:pb-4">
            Our Mission
          </h2>
        </motion.div>

        {/* Paragraph */}
        <motion.p
          className="lg:w-3/4 tracking-wide max-lg:text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          To protect lives and improve water systems through reliable,
          innovative safety technologies. We aim to set new standards in water
          treatment safety by developing products that not only meet today’s
          regulatory requirements, but also anticipate tomorrow’s challenges.
          Safety, reliability, and sustainability are at the heart of everything
          we do.
        </motion.p>
      </div>
    </section>
  );
};

export default OurMission;
