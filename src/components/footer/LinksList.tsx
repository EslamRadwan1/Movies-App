import { Link } from "react-router-dom";

type LinksListProps = {
  title: string;
  items: {
    name: string;
    path: string;
  }[];
};

export default function LinksList({ title, items }: LinksListProps) {
  return (
    <div>
      {/* List Title */}
      <h4 className="text-xl font-bold mb-3">{title}</h4>
      {/* List Items */}
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={item.name + index} className="text-muted-foreground transition-all duration-200 hover:text-accent">
            <Link to={item.path} className="block">
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
