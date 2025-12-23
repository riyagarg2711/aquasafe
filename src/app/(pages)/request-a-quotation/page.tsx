import ContactHeader from "@/app/components/contact/ContactHeader";
import RequestFormAndInfo from "@/app/components/contact/RequestFormAndInfo";

export const metadata = {
  title: "Contact Us | Aquasafe Technologies",
  description:
    "Get in touch with Aquasafe Technologies for water chlorination solutions. Reach out via phone, email, or visit our offices.",
  keywords:
    "Contact AquaSafe Technologies, Water Chlorination Support, Customer Service, Aquasafe Technologies India",
  openGraph: {
    title: "Contact Us | Aquasafe Technologies",
    description:
      "Connect with the Aqua Safe team for inquiries, support, or service requests.",
    url: "https://yourdomain.com/contact",
    siteName: "Aquasafe Technologies",
    type: "website",
  },
};

function page() {
  return (
    <>
      <ContactHeader text="Request A Quotation" />
      <RequestFormAndInfo />
    </>
  );
}

export default page;
