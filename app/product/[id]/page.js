import { ALL_PRODUCTS, getProductById } from '@/data/storefrontData';
import ProductDetailView from '@/components/ProductDetailView';

export function generateStaticParams() {
  return ALL_PRODUCTS.map((product) => ({ id: product.id }));
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);
  return <ProductDetailView product={product} />;
}
