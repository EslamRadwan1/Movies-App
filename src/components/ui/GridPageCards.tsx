type GridPageCardsProps = {
  children: React.ReactNode;
};

export default function GridPageCards({ children }: GridPageCardsProps) {
  return <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-2.5">{children}</div>;
}
