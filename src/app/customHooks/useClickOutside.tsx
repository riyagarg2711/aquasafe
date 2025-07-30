import { useRef, useEffect } from "react";

type CloseHandler = () => void; // or (arg: number) => void if needed

const useClickOutside = (close: CloseHandler) => {
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      close(); // or close(1) if using number
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return { dropdownRef };
};

export default useClickOutside;
