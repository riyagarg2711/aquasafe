import ContactFormAndInfo from "@/app/components/contact/ContactFormAndInfo";
import ContactHeader from "@/app/components/contact/ContactHeader";

export const metadata = {
  title: "Contact Us | Aquasafe Technologies",
  description:
    "Get in touch with Aquasafe Technologies for water chlorination solutions. Reach out via phone, email, or visit our offices.",
  keywords:
    "Contact AquaSafe Technologies, Water Chlorination Support, Customer Service, Aqua Safe India",
  openGraph: {
    title: "Contact Us | Aquasafe Technologies",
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
      <ContactHeader text="Contact Us" />
      <ContactFormAndInfo />
    </>
  );
}

export default page;
