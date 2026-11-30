"use client";

import { useParams } from "next/navigation";
import ProductForm from "@/components/products/ProductForm";
import ErrorMessage from "@/components/ui/ErrorMessage";
import LoadingBlock from "@/components/ui/LoadingBlock";
import PageHeader from "@/components/ui/PageHeader";
import { useProducts } from "@/hooks/useProducts";

export default function EditProductPage() {
  const { id } = useParams();
  const { products, loading, error } = useProducts();
  const product = products.find((item) => item.id === Number(id));

  return (
    <>
      <PageHeader eyebrow="Catálogo / Productos" title="Editar producto" backHref="/" />
      {loading && <LoadingBlock label="Cargando producto…" />}
      {!loading && error && <ErrorMessage message={error} />}
      {!loading && !error && !product && (
        <div className="panel empty-state">
          <strong>El producto indicado no existe en el sistema</strong>
        </div>
      )}
      {product && <ProductForm product={product} />}
    </>
  );
}