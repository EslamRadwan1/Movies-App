import { ChevronDown } from "lucide-react";
import useOpen from "../../hooks/useOpen";

type SelectProps = {
  options: string[];
  selected: number;
  changeTheSelect: (newSelect: number) => void;
};

export default function Select({
  options,
  selected = 1,
  changeTheSelect,
}: SelectProps) {
  const { isOpen, handleClick, handleClose } = useOpen();
  const activeOption = options.find((_, index) => index + 1 === selected);
  return (
    <>
      <div
        onClick={handleClick}
        className="relative z-20 w-45 cursor-pointer text-center select-none"
      >
        {/* Input */}
        <div
          title={activeOption}
          className={`px-6 py-2 border-b border-border-strong font-semibold text-[#f1f4f3] flex items-center justify-center gap-1 bg-accent transition-all duration-300 ${isOpen ? "rounded-t-md" : "rounded-md"}`}
        >
          <span className="line-clamp-1">{activeOption}</span>
          <ChevronDown aria-hidden="true" size={20} strokeWidth={2.5} />
        </div>

        {/* Drop Menu */}
        <div
          className={`absolute left-0 top-full w-full max-h-0 rounded-b-md divide-y divide-border flex flex-col bg-accent-container overflow-auto scrollbar-none transition-all duration-300 ${isOpen ? "max-h-50" : "max-h-0"}`}
        >
          {options.map((option, index) => (
            <span
              key={option + index}
              onClick={() => changeTheSelect(index + 1)}
              className={`px-6 py-2 transition-colors duration-300 hover:bg-accent-foreground ${index + 1 === selected && "bg-accent-foreground"}`}
            >
              {option}
            </span>
          ))}
        </div>
      </div>
      {/* Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={handleClose}
          className="fixed inset-0 z-1 h-dvh"
        ></div>
      )}
    </>
  );
}
