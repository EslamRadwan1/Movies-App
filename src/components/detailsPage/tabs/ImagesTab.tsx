import { useState } from "react";
import type { Image } from "../../../types/person";
import noImg from "../../../assets/no-img.webp";

type ImageTabProps = {
  name: string;
  profiles: Image[];
};

export default function ImagesTab({ name, profiles }: ImageTabProps) {
  const [selectedImage, setSelectedImage] = useState("");

  if (!profiles || profiles.length === 0)
    return (
      <p className="text-center text-muted-foreground p-4">
        No Images to show.
      </p>
    );

  return (
    <article className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
      {profiles.map((img, index) => (
        <div
          key={img.file_path || index}
          className="group relative aspect-2/3 shrink-0 overflow-hidden rounded-lg bg-surface-highest select-none cursor-pointer"
        >
          <img
            src={
              img.file_path
                ? `https://image.tmdb.org/t/p/w342${img.file_path}`
                : noImg
            }
            alt={`${name} photo ${index + 1}`}
            loading="lazy"
            onClick={() => setSelectedImage(img.file_path ?? "")}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-103"
          />
        </div>
      ))}

      {/* Image Window */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage("")}
          className="fixed inset-0 bg-black/85 flex items-center justify-center z-1000 cursor-zoom-out p-5 select-none"
        >
          <img
            src={`https://image.tmdb.org/t/p/original${selectedImage}`}
            alt={name}
            className="max-w-[90vw] max-h-[90vh] rounded-lg"
          />
        </div>
      )}
    </article>
  );
}
