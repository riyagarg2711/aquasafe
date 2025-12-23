import FaqHeader from "@/app/components/faq/FaqHeader";
import FaqSection from "@/app/components/faq/FaqSection";


export const metadata = {
  title: "FAQ | Aquasafe Technologies",
  description:
    "Get in touch with Aquasafe Technologies Technologies for water chlorination solutions. Reach out via phone, email, or visit our offices.",
  keywords:
    "Contact Aquasafe Technologies, Water Chlorination Support, Customer Service, Aquasafe Technologies India",
  openGraph: {
    title: "FAQ | Aquasafe Technologies",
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
      <FaqHeader />
      <FaqSection/>
    </>
  );
}

export default page;
