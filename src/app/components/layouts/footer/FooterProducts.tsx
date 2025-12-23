import Link from "next/link";

const products = [
  { href: "/products/hydro-series-chloroscrub-ultra", label: "Chlorine Gas Dry Scrubber" },
  { href: "/products/water-analyzer", label: "Water Analyzer" },
  { href: "/products/auto-switchover-system", label: "Auto Switchover System" },
  { href: "/products/chlorinator", label: "Chlorinator" },
  { href: "/products/chlorine-gas", label: "Chlorine Gas" },
  { href: "/products/leak-detector", label: "Leak-Detector" },
  { href: "/products/shutoff-valve", label: "Shutoff Valve" },
];

const FooterProducts = () => (
  <div className="md:w-1/2 lg:w-1/4">
    <h2 className="text-xl lg:text-2xl font-roboto">Products</h2>
    <div className="gradient50 w-12 h-1 rounded"></div>
    <div className="grid pt-4 gap-y-1">
      {products.map(({ href, label }) => (
        <Link key={href} href={href} className="link-hover">
          {label}
        </Link>
      ))}
    </div>
  </div>
);

export default FooterProducts;

