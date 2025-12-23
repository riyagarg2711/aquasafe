import Image from "next/image";
import { MoveRight } from "lucide-react";

import { productList } from "@/app/utils/productList";
import PrimaryButton from "../ui/button/PrimaryButton";
import OutlinePrimaryButton from "../ui/button/OutlinePrimaryButton";

const ProductList = () => {
  return (
    <section className="container mb-6 lg:mb-20">
      {productList.map((prod, ind) => {
        return (
          <div
            key={ind}
            className="md:flex md:gap-7 border-b-2 border-secondary py-10"
          >
            <div className="md:w-[30%] bg-blue100 p-2 rounded-lg">
              <div className="flex flex-wrap items-center h-full">
                <Image
                  src={prod.prodImage}
                  alt={prod.name}
                  className="mx-auto"
                  width={300}
                  height={300}
                />
              </div>
            </div>
            <div className="md:w-[70%] max-md:pt-6">
              <div className="flex flex-wrap items-center h-full">
                <h2 className="text-xl lg:text-2xl font-roboto font-semibold text-black100">
                  {prod.name}
                </h2>
                <p className="py-4">{prod.desc}</p>
                <div className="flex gap-3">
                  <PrimaryButton
                    text="Learn More"
                    url={`/products/${prod.slug}`}
                    bApply={true}
                    icon={<MoveRight size={23} />}
                  />
                  <OutlinePrimaryButton
                    text="Get A Quote"
                    url="request-a-quotation"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default ProductList;
