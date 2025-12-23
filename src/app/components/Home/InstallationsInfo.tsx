import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

import installationCount from "../../../../public/images/installation.png";
import SubHeadingWhite from "../ui/button/SubHeadingWhite";

const InstallationsInfo = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-[url('/images/installation-bg.jpg')] bg-cover bg-no-repeat py-22 bg-fixed max-lg:text-center">
      <div
        className="bg-primary p-6 rounded-lg lg:flex items-center max-w-7xl mx-auto"
        ref={ref}
      >
        <motion.div
          className="lg:w-1/4"
          initial={{ x: -100, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Image
            src={installationCount}
            alt="Site Installation Count"
            className="max-lg:mx-auto"
          />
        </motion.div>

        <motion.div
          className="lg:w-3/4"
          initial={{ x: 100, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <SubHeadingWhite text="Installed at 3,000+ Sites in India" center={true} />
          <p className="text-white pt-3">
            Aquasafe Technologies has been successfully installed across more than 3,000
            sites, delivering reliable and automated chlorination to ensure clean,
            safe drinking water. From rural villages to urban centers, our system
            helps communities maintain consistent water quality with real-time
            monitoring and smart alerts.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default InstallationsInfo;
