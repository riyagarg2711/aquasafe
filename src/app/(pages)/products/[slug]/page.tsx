import { Metadata } from "next";
import { MoveRight } from "lucide-react";
import { mainProductList as products } from "@/app/utils/mainProductList";
import NotFound from "@/app/not-found";
import PrimaryButton from "@/app/components/ui/button/PrimaryButton";
import TabContainer from "@/app/components/singleProduct/TabContainer";
import ProductImageGallery from "@/app/components/singleProduct/ProductImageGallery";

/* ---------- 1. prerender paths ---------- */
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

/* ---------- 2. dynamic metadata ---------- */
type Params = Promise<{ slug: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params; // 👈  unwrap the promise
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: `${product.name} | Aquasafe Technologies`,
    description: product.desc ?? `Learn more about ${product.name}.`,
    openGraph: {
      title: `${product.name} | Aquasafe Technologies`,
      description: product.desc ?? `Learn more about ${product.name}.`,
    },
  };
}

/* ---------- 3. the page itself ---------- */
export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params; // 👈  unwrap here too
  const product = products.find((p) => p.slug === slug);

  if (!product) return <NotFound />;

  const btnIcon = <MoveRight size={23} />;

  return (
    <section className="bg-blue100 py-8 lg:py-20">
      <div className="container lg:flex lg:gap-8">
        <div className="lg:w-[30%]">
          <h1 className="text-2xl font-bold font-roboto pb-4 text-primary lg:hidden">
            {product.name}
          </h1>
          {/* remember to add width/height OR fill */}
          <ProductImageGallery
            images={product.prodImg}
            productName={product.name}
          />
        </div>
        <div className="lg:w-[70%] pt-5">
          <h1 className="text-4xl font-bold font-roboto pb-8 text-primary hidden lg:block">
            {product.name}
          </h1>
          <PrimaryButton
            text="Get A Quote"
            url="/request-a-quotation"
            bApply
            icon={btnIcon}
          />
          <TabContainer tabs={product.tabs} />
        </div>
      </div>
    </section>
  );
}
