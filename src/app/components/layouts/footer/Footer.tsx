import React from "react";
import FooterLogo from "./FooterLogo";
import FooterLinks from "./FooterLinks";
import FooterContact from "./FooterContact";
import FooterCopyright from "./FooterCopyright";
import FooterProducts from "./FooterProducts";

const Footer = () => {
  return (
    <footer className="bg-primary text-white text-base">
      <div className="container md:flex flex-wrap py-12 max-lg:space-y-6">
        <FooterLogo />
        <FooterLinks />
        <FooterProducts />
        <FooterContact />
      </div>
      <FooterCopyright />
    </footer>
  );
};

export default Footer;
