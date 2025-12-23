"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion, useInView } from "framer-motion";

import { heroSlides } from "@/app/utils/heroSlides";
import line from "../../../../public/icons/hero-line.svg";

import PrimaryButton from "../ui/button/PrimaryButton";
import SecondaryButton from "../ui/button/SecondaryButton";

const HeroSection = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const autoplay = useRef(Autoplay({ delay: 5000, stopOnInteraction: false }));

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    autoplay.current,
  ]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect(); // set initial
  }, [emblaApi, onSelect]);
  return (
    <section className="relative w-full max-lg:h-[700px] h-[550px] lg:max-2xl:h-[455px] overflow-hidden bg-primary text-white">
      <div
        className="embla h-full"
        ref={emblaRef}
        onMouseEnter={() => autoplay.current.stop()}
        onMouseLeave={() => autoplay.current.play()}
      >
        <div className="embla__container flex h-full">
          {heroSlides.map((slide, index) => {
            const ref = useRef(null);
            const isInView = useInView(ref, { once: true, margin: "-100px" });
            return (
              <div
                className="embla__slide flex-[0_0_100%] relative h-full"
                key={slide.id}
              >
                <div
                  className="container lg:h-full lg:content-center max-lg:py-10"
                  ref={ref}
                >
                  <motion.h1
                    className="lg:text-5xl text-3xl font-bold max-w-[550px] lg:leading-14 font-roboto"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    {slide.title}
                  </motion.h1>

                  <motion.p
                    className="mt-3 mb-6 max-w-[700px] lg:max-xl:pr-40"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    {slide.description}
                  </motion.p>
                  <motion.div
                    className="flex gap-3"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                      delay: 0.6,
                    }}
                  >
                    <PrimaryButton text={slide.btnText} url={slide.btnUrl} />
                    <SecondaryButton
                      text="Get A Quote"
                      icon={true}
                      url="/request-a-quotation"
                    />
                  </motion.div>
                </div>
                <div className="gradient50 w-full h-2"></div>
                <Image
                  src={slide.mobileImg}
                  alt="Smart Chlorine Control"
                  className="w-full"
                />
                {/* Decorative line and image */}
                <Image
                  src={line}
                  alt="curve"
                  className="absolute top-0 z-10 3xl:right-[590px] lg:max-3xl:right-[388px] lg:max-2xl:right-[155px] lg:max-2xl:rotate-y-45 hidden lg:block"
                />
                <Image
                  src={slide.image}
                  alt="Smart Chlorine Control"
                  priority={index === 0}
                  className="absolute right-0 top-0 z-0 lg:max-3xl:w-3xl lg:max-3xl:h-full lg:max-2xl:w-[468px] hidden lg:block"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Dots indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => emblaApi && emblaApi.scrollTo(idx)}
            className={`w-12 h-2 transition-all duration-300 cursor-pointer ${
              idx === selectedIndex ? "gradient50" : "bg-gray-200"
            }`}
            aria-label="Slide Content"
          ></button>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
