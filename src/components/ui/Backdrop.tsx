type BackdropProps = {
  isShown: boolean;
  onClick: () => void;
};
export default function Backdrop({ isShown, onClick }: BackdropProps) {
  return (
    <div
      onClick={onClick}
      className={`fixed top-0 inset-0 h-dvh bg-black/50 backdrop-blur-xs z-40 transition-opacity duration-300 ease-in-out ${isShown ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
    ></div>
  );
}
