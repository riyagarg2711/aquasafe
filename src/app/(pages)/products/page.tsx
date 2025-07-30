
import ProductHeader from "@/app/components/products/ProductHeader";
import ProductList from "@/app/components/products/ProductList";

export const metadata = {
  title: "Products | Aquasafe Technologies",
  description:
    "Get in touch with Aquasafe Technologies for water chlorination solutions. Reach out via phone, email, or visit our offices.",
  keywords:
    "Contact Aqua Safe, Water Chlorination Support, Customer Service, Aquasafe Technologies India",
  openGraph: {
    title: "About Us | Aquasafe Technologies",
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
     <ProductHeader />
     <ProductList />
    </>
  );
}

export default page;
