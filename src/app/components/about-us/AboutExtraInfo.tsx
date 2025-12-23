"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const infoItems = [
  {
    title: "Expertise",
    description:
      "With years of experience in water treatment safety, our engineers and field specialists understand the complexities of chlorination systems and regulatory compliance. We offer technical guidance, training, and custom-built solutions to fit your exact needs.",
  },
  {
    title: "Quality",
    description:
      "Every product we offer is built to last—Manufactured with durable materials and tested under real-world conditions. Our commitment to quality means fewer breakdowns, lower maintenance, and safer environments.",
  },
  {
    title: "Time-Efficiency",
    description:
      "From planning to installation, we work quickly and effectively. Our streamlined processes, trained teams, and pre-configured systems allow for rapid deployment without compromising safety or performance.",
  },
  {
    title: "Cost-Effective Solutions",
    description:
      "We understand the importance of budgeting. That’s why our systems are designed for long-term value—reducing operational downtime, maintenance costs, and safety risks, ultimately saving money over the life of the system.",
  },
];

const AboutExtraInfo = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-10 lg:py-15 container" ref={ref}>
      <div className="md:grid md:grid-cols-2 md:gap-5">
        {infoItems.map(({ title, description }, index) => (
          <motion.div
            key={index}
            className="bg-blue100 rounded-2xl max-md:mb-4 shadow-lg"
            initial={{ opacity: 0, scale: 0.8, rotateX: 30 }}
            animate={isInView ? { opacity: 1, scale: 1, rotateX: 0 } : {}}
            transition={{
              duration: 0.7,
              delay: index * 0.2,
              ease: "easeOut",
            }}
          >
            <h2 className="text-secondary font-semibold font-roboto text-xl lg:text-2xl border-b-1 border-secondary p-4 lg:p-6">
              {title}
            </h2>
            <p className="p-4 lg:p-6">{description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AboutExtraInfo;
