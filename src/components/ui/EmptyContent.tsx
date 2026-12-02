import { useNavigate } from "react-router-dom";

type EmptyContentProps = {
  imgPath: string;
  description: string;
  btnText?: string;
};

export default function EmptyContent({
  imgPath,
  description,
  btnText = "Explore Movies & TV Shows",
}: EmptyContentProps) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center gap-6 justify-center mt-9 text-muted-foreground">
      <img src={imgPath} alt="Empty" className="w-120 max-w-full" />
      <p className="w-140 max-w-full font-fuzzy font-bold text-sm text-center text-muted-foreground/60">
        {description}
      </p>
      <button
        onClick={() => navigate("/")}
        className="font-fuzzy px-5 py-2.5 text-muted-foreground/80 font-semibold border border-border-strong rounded cursor-pointer select-none"
      >
        {btnText}
      </button>
    </div>
  );
}
