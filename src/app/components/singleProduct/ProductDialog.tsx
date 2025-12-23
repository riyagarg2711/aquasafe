import Modal from "@/app/portal/Modal";
import Image, { StaticImageData } from "next/image";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProductDialogProps {
  image: StaticImageData;
  closeDialog: () => void;
}

const ProductDialog = ({ image, closeDialog }: ProductDialogProps) => {
  return (
    <AnimatePresence>
      <Modal closeDialog={closeDialog}>
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed inset-0 bg-black/50 z-[9998]"
          onClick={closeDialog}
        />

        {/* Dialog Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: -100 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: -100 }}
          transition={{
            duration: 0.6, // slowed down
            ease: "easeInOut", // smoother easing
          }}
          className="z-[9999] fixed left-1/2 top-[100px] -translate-x-1/2 max-w-2xl w-[95%] border border-secondary bg-blue100 rounded-xl shadow-2xl"
        >
          <X
            className="text-secondary absolute top-3 right-3 lg:-right-12 cursor-pointer"
            size={40}
            onClick={closeDialog}
          />
          <Image
            src={image}
            alt="Aquasafe Technologies Product"
            className="w-full rounded-b-xl"
          />
        </motion.div>
      </Modal>
    </AnimatePresence>
  );
};

export default ProductDialog;
