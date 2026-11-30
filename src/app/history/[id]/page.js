"use client";

import { useParams, useRouter } from "next/navigation";
import HistoryTable from "@/components/history/HistoryTable";
import ErrorMessage from "@/components/ui/ErrorMessage";
import LoadingBlock from "@/components/ui/LoadingBlock";
import PageHeader from "@/components/ui/PageHeader";
import { useHistory } from "@/hooks/useHistory";
import { useProducts } from "@/hooks/useProducts";

export default function ProductHistoryPage() {
  const router = useRouter();
  const productId = Number(useParams().id);
  const { products, loading: loadingProducts, error: productsError } = useProducts();
  const { movements, loading, error } = useHistory(productId);
  const product = products.find((item) => item.id === productId);

  return (
    <>
      <PageHeader
        eyebrow="Registro de movimientos"
        title={
          product ? (
            <>Historial: {product.name} <span className="muted">({product.sku})</span></>
          ) : (
            "Historial"
          )
        }
        backHref="/"
      >
        {product && (
          <div className="d-flex align-items-end gap-4">
            <div>
              <label className="eyebrow d-block mb-1" htmlFor="history-product">Producto</label>
              <select id="history-product" className="field-input" value={product.id}
                onChange={(event) => router.push(`/history/${event.target.value}`)}>
                {products.map((item) => (
                  <option key={item.id} value={item.id}>{item.name} ({item.sku})</option>
                ))}
              </select>
            </div>
            <div className="ps-4" style={{ borderLeft: "1px solid var(--line)" }}>
              <div className="eyebrow">Stock actual</div>
              <strong style={{ fontSize: 28, fontWeight: 500 }}>{product.current_stock}</strong>{" "}
              <span className="muted">uds.</span>
            </div>
          </div>
        )}
      </PageHeader>

      <div className="panel">
        {(loadingProducts || loading) && <LoadingBlock label="Cargando historial…" />}
        {!loadingProducts && productsError && <ErrorMessage message={productsError} />}
        {!loadingProducts && !productsError && !product && (
          <div className="empty-state"><strong>El producto indicado no existe en el sistema</strong></div>
        )}
        {product && !loading && error && <ErrorMessage message={error} />}
        {product && !loading && !error && movements.length === 0 && (
          <div className="empty-state">El producto no tiene movimientos registrados.</div>
        )}
        {product && !loading && !error && movements.length > 0 && <HistoryTable movements={movements} />}
      </div>
    </>
  );
}