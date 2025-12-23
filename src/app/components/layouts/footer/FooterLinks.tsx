import Link from "next/link";

const links = [
  { href: "/about-us", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/downloads", label: "Downloads" },
  { href: "/faq", label: "FAQ" },
  { href: "/request-a-quotation", label: "Request Quotation" },
  { href: "/contact-us", label: "Contact Us" },
];

const FooterLinks = () => (
  <div className="w-1/4 max-lg:w-1/2">
    <h2 className="text-xl lg:text-2xl font-roboto">Links</h2>
    <div className="gradient50 w-12 h-1 rounded"></div>
    <div className="grid pt-4 gap-y-1">
      {links.map(({ href, label }) => (
        <Link key={href} href={href} className="link-hover">
          {label}
        </Link>
      ))}
    </div>
  </div>
);

export default FooterLinks;
