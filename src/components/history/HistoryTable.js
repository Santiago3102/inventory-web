import { formatDate, formatTime } from "@/lib/format";
import styles from "./HistoryTable.module.css";

/** Movements of one product, already ordered by the API (newest first). */
export default function HistoryTable({ movements }) {
  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>
            <th>Fecha/Hora</th>
            <th>Tipo</th>
            <th>Cantidad</th>
            <th>Stock</th>
            <th>Nota</th>
          </tr>
        </thead>
        <tbody>
          {movements.map((movement) => {
            const isEntry = movement.type === "ENTRY";
            return (
              <tr key={movement.id}>
                <td>
                  <strong>{formatDate(movement.created_at)}</strong>
                  <small>{formatTime(movement.created_at)}</small>
                </td>
                <td>
                  <span className={`${styles.type} ${isEntry ? "" : styles.exit}`}>
                    {isEntry ? "Entrada" : "Salida"}
                  </span>
                </td>
                <td className={isEntry ? styles.in : styles.out}>
                  {isEntry ? "+" : "−"}{movement.quantity}
                </td>
                <td>{movement.stock_before} → {movement.stock_after}</td>
                <td className="muted">{movement.note ?? "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}