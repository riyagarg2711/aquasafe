import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MoveRight } from "lucide-react";

import SubHeadingBlack from "../ui/button/SubHeadingBlack";
import PrimaryButton from "../ui/button/PrimaryButton";
import scrubber from "../../../../public/images/products/scrubber/scrubber1.png";
import shutoff3 from "../../../../public/images/products/shutoffValve/shutoffValve3.png";
import analyzer from "../../../../public/images/products/analyzer/analyzer1.png";
import switchOver1 from "../../../../public/images/products/switchOver/switchOver1.png";

const ProductSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-14 max-lg:py-10">
      <div className="container text-center">
        <div ref={ref}>
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            <SubHeadingBlack text="Our Products" center={true} />
          </motion.div>

          <motion.p
            className="max-w-4xl mx-auto py-2 lg:py-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Engineered for excellence—Aquasafe Technologies offers a full line of advanced
            safety and monitoring products tailored for water treatment
            facilities. Discover our core offerings:
          </motion.p>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
              delay: 0.5,
            }}
          >
            <PrimaryButton
              text="View All"
              bApply
              url="/products"
              icon={<MoveRight size={23} />}
            />
          </motion.div>
        </div>
        <div className="grid grid-cols-4 pt-10 lg:pt-12 lg:pb-10 gap-4 max-lg:grid-cols-2 max-md:gap-2">
          {productList.map((prod, ind) => {
            const cardRef = useRef(null);
            const inView = useInView(cardRef, { once: true, margin: "-100px" });

            return (
              <motion.div
                ref={cardRef}
                key={ind}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: ind * 0.2 }}
                className="bg-blue100 p-4 rounded-md relative overflow-hidden group pb-12 hover:scale-105 transform transition-transform duration-500"
              >
                <Image
                  src={prod.image}
                  alt="dummy product"
                  className="mx-auto"
                  width={250}
                  height={250}
                />
                <h3 className="font-medium font-roboto py-6 text-black-100">
                  {prod.name}
                </h3>
                <div className="flex justify-center absolute lg:-bottom-[50px] text-base left-0 right-0 max-lg:bottom-4 group-hover:bottom-4 transition-bottom duration-500">
                  <PrimaryButton
                    text="View Details"
                    bApply
                    url={`/products/${prod.slug}`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;

export const productList = [
  {
    slug: "hydro-series-chloroscrub-ultra",
    name: "Hydro-Series - Chloroscrub Ultra",
    image: scrubber,
  },
  {
    slug: "water-analyzer",
    name: "Water Analyzer",
    image: analyzer,
  },
  {
    slug: "auto-switchover-system",
    name: "Auto Switchover System",
    image: switchOver1,
  },
  {
    slug: "shutoff-valve",
    name: "Shutoff Valve",
    image: shutoff3,
  },
];
