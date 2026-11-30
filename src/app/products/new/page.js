import ProductForm from "@/components/products/ProductForm";
import PageHeader from "@/components/ui/PageHeader";

export default function NewProductPage() {
  return (
    <>
      <PageHeader eyebrow="Catálogo / Productos" title="Nuevo producto" backHref="/" />
      <ProductForm />
    </>
  );
}