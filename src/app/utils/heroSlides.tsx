import slide1 from "../../../public/images/slide5.png";
import slide2 from "../../../public/images/slide2.png";
import mobileSlide1 from "../../../public/images/mobile-slide-1.jpg";
import mobileSlide2 from "../../../public/images/product-bg.jpg";

export const heroSlides = [
  {
    id: 1,
    title: (<>Safe Water. Smart <span className="text-secondary">Chlorine Control.</span></>),
    description:
      "From real-time analyzers to advanced safety systems, Aquasafe offers intelligent, in-house solutions to elevate your water treatment facility's performance and protection.",
    image: slide1,
    btnText: "Explore Products",
    btnUrl: "/products",
    mobileImg: mobileSlide1,
  },
  {
    id: 2,
    title: (<>Hydro-Series<br></br><span className="text-secondary">Chloro Scrub Ultra</span></>),
    description:
      "A first line of defense against chlorine gas leaks, our dry scrubber uses non-toxic media to safely convert chlorine into stable salts This results in a system that is safer, more reliable, and far easier to maintain",
    image: slide2,
    btnText: "Learn More",
    btnUrl: "/products/hydro-series-chloroscrub-ultra",
    mobileImg: mobileSlide2,
  },
];
