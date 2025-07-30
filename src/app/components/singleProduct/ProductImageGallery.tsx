"use client";
import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import ProductDialog from "./ProductDialog";

interface ProductImageGalleryProps {
  images: StaticImageData[];
  productName: string;
}

const ProductImageGallery = ({
  images,
  productName,
}: ProductImageGalleryProps) => {
  const [selectedImage, setSelectedImage] = useState<StaticImageData>(
    images[0]
  );
  const [imageKey, setImageKey] = useState(0); // to trigger animation on change
  const [openDialog, setOpenDialog] = useState(false);

  const handleImageClick = (img: StaticImageData) => {
    if (img !== selectedImage) {
      setSelectedImage(img);
      setImageKey((prev) => prev + 1); // force key change for animation
    }
  };

  return (
    <div>
      {/* Main Image with Animation */}
      <div className="rounded-md border border-gray-300 bg-gray-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={imageKey}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            onClick={() => setOpenDialog(true)}
            className="cursor-pointer"
          >
            <Image src={selectedImage} alt={productName} className="w-full" />
          </motion.div>
        </AnimatePresence>
      </div>
      {/* Thumbnail Images */}
      <ul className="flex mt-3 gap-1 rounded border border-gray-300 p-1 bg-gray-1">
        {images.map((img, idx) => (
          <li key={idx}>
            <Image
              src={img}
              alt={`${productName} thumbnail ${idx + 1}`}
              width={80}
              height={80}
              className={`rounded border-1 cursor-pointer transition duration-200 ${
                selectedImage === img ? "border-secondary" : "border-gray-300"
              }`}
              onClick={() => handleImageClick(img)}
            />
          </li>
        ))}
      </ul>
      {openDialog && (
        <ProductDialog
          image={selectedImage}
          closeDialog={() => setOpenDialog(false)}
        />
      )}
    </div>
  );
};

export default ProductImageGallery;
