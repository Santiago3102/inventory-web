import { swatchColor } from "@/lib/format";

/** Products at or below their minimum stock, with a shortcut to register an entry. */
export default function AlertTable({ alerts, onEntry }) {
  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>SKU</th>
            <th>Stock actual</th>
            <th>Stock mínimo</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {alerts.map((product) => (
            <tr key={product.id}>
              <td>
                <div className="d-flex align-items-center gap-3 fw-semibold">
                  <span style={{ width: 34, height: 34, background: swatchColor(product.id), flex: "none" }} />
                  {product.name}
                </div>
              </td>
              <td><span className="sku-chip">{product.sku}</span></td>
              <td className="stock-low">
                <strong>{product.current_stock}</strong> <span className="muted">uds.</span>
              </td>
              <td>{product.minimum_stock} <span className="muted">uds.</span></td>
              <td className="text-end">
                <button type="button" className="btn btn-line" onClick={() => onEntry(product)}>
                  Registrar entrada
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}