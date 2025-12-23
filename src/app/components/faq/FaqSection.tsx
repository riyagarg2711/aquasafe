"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { faqData } from "@/app/utils/faqData";

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  let questionCounter = 0;

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const toggleIndex = (index: number) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <motion.section
      ref={sectionRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="py-4 md:py-10 container"
    >
      <h2 className="text-2xl lg:text-3xl font-bold mb-6 text-center">FAQs</h2>

      {faqData.map((group, groupIndex) => (
        <div key={group.title} className="mb-4 lg:mb-8">
          <h3 className="text-lg md:text-xl font-semibold font-roboto text-primary mb-2 lg:mb-4">
            {group.title}
          </h3>
          <div className="space-y-1 md:space-y-2">
            {group.items.map((item, itemIndex) => {
              const globalIndex = `${groupIndex}-${itemIndex}`;
              const numericIndex = Number(globalIndex.replace("-", ""));
              const isOpen = activeIndex === numericIndex;
              questionCounter++;

              return (
                <div
                  key={item.question}
                  className="border-secondary border bg-blue100 rounded-md p-4 cursor-pointer"
                  onClick={() => toggleIndex(numericIndex)}
                >
                  <p className="w-full text-left font-semibold flex justify-between items-center">
                    Q{questionCounter}. {item.question}
                    <span className="text-secondary text-2xl">
                      {isOpen ? "−" : "+"}
                    </span>
                  </p>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <p className="mt-2 text-gray-700">A: {item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </motion.section>
  );
};

export default FaqSection;
