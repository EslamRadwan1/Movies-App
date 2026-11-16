import { useState } from "react";

export default function useOpen() {
  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => setIsOpen((prev) => !prev);
  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);
  return { isOpen, handleClick, handleOpen, handleClose };
}
