import { ReactNode } from "react";
import { createPortal } from "react-dom";
import useClickOutside from "../customHooks/useClickOutside";

type ModalProps = {
  children: ReactNode;
  closeDialog: () => void;
};

const Modal = ({ children, closeDialog }: ModalProps) => {
  const { dropdownRef } = useClickOutside(closeDialog);

  const modalRoot = document.getElementById("modal-root");

  // Add null check for modalRoot
  if (!modalRoot) return null;

  return createPortal(
    <div className="before:content-[''] before:top-0 before:block before:w-full before:h-full before:left-0 before:fixed before:bg-[#000000c0] before:z-9999">
      <div ref={dropdownRef}>{children}</div>
    </div>,
    modalRoot
  );
};

export default Modal;
