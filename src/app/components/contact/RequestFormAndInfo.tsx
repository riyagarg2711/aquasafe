"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ContactInfo from "./ContactInfo";
import RequestQuotationForm from "./RequestQuotationForm";

const RequestFormAndInfo = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section className="lg:py-15 py-6" ref={ref}>
      <div className="lg:flex container lg:gap-12 items-center">
        {/* Left: Form */}
        <motion.div
          className="lg:w-3/5 p-6 max-lg:p-4 border-1 border-gray-200 shadow-1 rounded-lg"
          initial={{ opacity: 0, x: -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-black-00 pb-3 lg:pb-6 text-primary font-medium pr-6 max-lg:text-sm max-lg:pr-0">
            We’d love to provide you with a personalised quote. Simply fill out
            the quotation form below, and one of our representatives will be in
            touch with you as soon as possible.
          </p>
          <RequestQuotationForm />
        </motion.div>

        {/* Right: Info */}
        <motion.div
          className="lg:w-2/5 max-lg:pt-8 max-lg:ml-7"
          initial={{ opacity: 0, x: 60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ContactInfo />
        </motion.div>
      </div>
    </section>
  );
};

export default RequestFormAndInfo;
