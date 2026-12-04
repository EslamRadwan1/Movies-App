type BackdropProps = {
  isShown: boolean;
  zIndex?: number;
  onClick: () => void;
};
export default function Backdrop({
  isShown,
  zIndex = 50,
  onClick,
}: BackdropProps) {
  return (
    <div
      onClick={onClick}
      className={`fixed top-0 inset-0 h-dvh bg-black/60 backdrop-blur-sm z-${zIndex} transition-opacity duration-300 ease-in-out ${isShown ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
    ></div>
  );
}
