import FrontEndLayout from "@/components/layouts/FrontEndLayout";
import Navbar from "@/components/navbar/Navbar";
import ProductCard from "@/components/products/ProductCard";
import { products } from "@/constants/dummySneakers";

const ProductsPage = () => {
  return (
    <FrontEndLayout>
      <Navbar variant="solid" />
      <div className="mx-auto max-w-7xl p-6 lg:px-12 w-full">
        <div className="flex justify-between">
          <h2 className="text-2xl font-bold text-text md:text-3xl">
            Discover Sneakers
          </h2>
          {/* <FilterButton /> */}
        </div>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3 my-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </FrontEndLayout>
  );
};

export default ProductsPage;
