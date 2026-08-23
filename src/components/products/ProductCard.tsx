import { Product } from "@/types/products";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const categoryName = product.category?.name || product.categoryId;
  const formattedPrice = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(product.price);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative h-125 overflow-hidden rounded-4xl block"
    >
      <div className="w-full h-full relative">
        <Image
          src={product.imageUrl || "/images/slide.jpg"}
          alt={product.name}
          fill
          className="inset-0 object-cover transition duration-700 group-hover:scale-110"
        />
        {/* dark overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />

        {/* top badges */}
        <div className="absolute left-5 top-5 z-20 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-primary backdrop-blur-md">
          {categoryName}
        </div>

        {/* content card */}
        <div className="absolute bottom-5 left-5 right-5 z-20 rounded-[29px] border border-white/10 bg-white/10 p-5 backdrop-blur-2xl">
          <div className="flex items-start justify-between gap-4">
            <div className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium text-white">
              {formattedPrice}
            </div>
          </div>

          <h2 className="mt-5 text-2xl font-bold text-white line-clamp-1">
            {product.name}
          </h2>

          {/* features */}
          <div className="mt-5 flex flex-wrap gap-3 border-t border-white/10 pt-5">
            <div className="rounded-full bg-white/10 px-4 py-2 text-sm text-white">
              Slug: {product.slug}
            </div>
            <div className="rounded-full bg-white/10 px-4 py-2 text-sm text-white">
              Kho: {product.stock}
            </div>
            <div className="rounded-full bg-white/10 px-4 py-2 text-sm text-white">
              Hãng: {categoryName}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
