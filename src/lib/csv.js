/** Downloads `rows` (array of arrays) as a CSV file. Runs only in the browser. */
export function downloadCsv(filename, rows) {
  const escape = (value) => `"${String(value).replaceAll('"', '""')}"`;
  const content = rows.map((row) => row.map(escape).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob(["﻿" + content], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}