// Creates the fictional workbook used by the dashboard. Run with: yarn generate:data
import writeXlsxFile from "write-excel-file/node"

const projects = [
  ["PO-1001", "OPS-2025-01", "Warehouse Upgrade", 480000],
  ["PO-1002", "OPS-2025-02", "Fleet Tracking", 325000],
  ["PO-1003", "MKT-2025-01", "Website Redesign", 96000],
  ["PO-1004", "HR-2025-01", "Staff Training", 54000],
  ["PO-1005", "IT-2025-01", "Network Refresh", 210000],
  ["PO-1006", "IT-2025-01", "Help Desk Setup", 88000],
  ["PO-1007", "FIN-2026-01", "Payment Portal", 264000],
  ["PO-1008", "OPS-2026-01", "Solar Pilot", 390000],
  ["PO-1009", "MKT-2026-01", "Product Launch", 142000],
  ["PO-1010", "IT-2026-01", "Data Platform", 305000],
]
const invoicesPerProject = [6, 5, 3, 2, 4, 3, 5, 6, 3, 5]

const rows = []
projects.forEach(([po, budgetCode, name, budget], p) => {
  const count = invoicesPerProject[p]
  for (let i = 0; i < count; i++) {
    const amount = Math.round((budget * (0.7 + (i % 3) * 0.1)) / count)
    // Later projects still have open invoices; earlier ones are settled.
    const isPaid = p < 5 || i < count - (p % 3) - 1
    rows.push({
      po, budgetCode, budget, name,
      invoice: `INV-${String(rows.length + 1).padStart(4, "0")}`,
      date: new Date(Date.UTC(2025, p * 2 + i, 5 + ((p * 7 + i * 3) % 20))),
      amount,
      payment: isPaid ? amount : undefined,
    })
  }
})

const text = (column, key) => ({ column, type: String, value: (row) => row[key], width: 24 })
const number = (column, key) => ({ column, type: Number, value: (row) => row[key], width: 18 })

await writeXlsxFile(rows, {
  sheet: "Data",
  filePath: "src/app/data-sources/spreadsheet-1.xlsx",
  schema: [
    text("Purchase Order Number", "po"),
    text("Budget Code", "budgetCode"),
    number("Budget Amount", "budget"),
    text("Project Name", "name"),
    text("Invoice Num", "invoice"),
    { column: "Invoice Date", type: Date, format: "yyyy-mm-dd", value: (row) => row.date, width: 14 },
    number("Invoice Amount", "amount"),
    number("Payment Amount", "payment"),
  ],
})

console.log(`Wrote ${rows.length} invoices for ${projects.length} projects`)
