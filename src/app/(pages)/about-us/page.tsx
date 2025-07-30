import AboutExtraInfo from "@/app/components/about-us/AboutExtraInfo";
import AboutHeader from "@/app/components/about-us/AboutHeader";
import OurMission from "@/app/components/about-us/OurMission";
import WhyChoose from "@/app/components/about-us/WhyChoose";
import OverviewSection from "@/app/components/about-us/OverviewSection";

export const metadata = {
  title: "About Us | Aquasafe Technologies",
  description:
    "Get in touch with Aquasafe Technologies for water chlorination solutions. Reach out via phone, email, or visit our offices.",
  keywords:
    "Contact Aquasafe Technologies, Water Chlorination Support, Customer Service, Aquasafe Technologies India",
  openGraph: {
    title: "About Us | Aquasafe Technologies",
    description:
      "Connect with the Aquasafe Technologies team for inquiries, support, or service requests.",
    url: "https://yourdomain.com/contact",
    siteName: "Aquasafe Technologies",
    type: "website",
  },
};

function page() {
  return (
    <>
      <AboutHeader />
      <OverviewSection />
      <OurMission />
      <WhyChoose />
      <AboutExtraInfo />
    </>
  );
}

export default page;
