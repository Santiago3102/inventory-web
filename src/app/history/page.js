"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ErrorMessage from "@/components/ui/ErrorMessage";
import LoadingBlock from "@/components/ui/LoadingBlock";
import PageHeader from "@/components/ui/PageHeader";
import { useProducts } from "@/hooks/useProducts";

/** "Movimientos" in the navbar: opens the history of the first product. */
export default function HistoryIndexPage() {
  const router = useRouter();
  const { products, loading, error } = useProducts();
  const firstId = products[0]?.id;

  useEffect(() => {
    if (firstId) router.replace(`/history/${firstId}`);
  }, [firstId, router]);

  return (
    <>
      <PageHeader eyebrow="Registro de movimientos" title="Historial" />
      {loading && <LoadingBlock label="Cargando productos…" />}
      {!loading && error && <ErrorMessage message={error} />}
      {!loading && !error && products.length === 0 && (
        <div className="panel empty-state">
          <strong>Aún no hay productos</strong>
          Crea un producto para empezar a registrar movimientos.
        </div>
      )}
    </>
  );
}