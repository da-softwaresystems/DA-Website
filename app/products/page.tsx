import { ProductsPage } from "@/components/products/products-page";
import { productsIntro } from "@/data/products";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({ path: "/products", title: "Products", description: productsIntro.metaDescription });

export default function Products() {
  return <ProductsPage />;
}
