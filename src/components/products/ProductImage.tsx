"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductImageProps {
  image: string;
  name: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  className?: string;
}

export const ProductImage = ({
  image,
  name,
  width,
  height,
  priority,
  sizes,
  className,
}: ProductImageProps) => {
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <Image
        fill
        src={image}
        alt={name}
        priority={priority}
        sizes={sizes}
        className={cn("object-cover brightness-90", className)}
      />
    </div>
  );
};
