import { HandCoins, HandHelping, Receipt } from "lucide-react"

import { GET_AnalyticInvoiceRes } from "@/endpoints/analytic-invoice/_types"

import InvoiceCardtronCard from "./invoice-cardtron-card"


interface DashboardCardtronProps {
  data: GET_AnalyticInvoiceRes | null | undefined;
  isLoading: boolean
}

export default function DashboardInvoiceCardtron({ data, isLoading }: DashboardCardtronProps) {
  const {
    paid_invoice_amt,
    paid_invoice_count,
    unpaid_invoice_amt,
    unpaid_invoice_count,
    total_invoice_amt,
    total_invoice_count,
  } = data || {}

  return (
    <>
      <InvoiceCardtronCard
        title="Total Invoice"
        icon={<Receipt size={20} className="text-gray-500" />}
        amount={total_invoice_amt}
        count={total_invoice_count}
        type="total"
        isLoading={isLoading}
      />

      <InvoiceCardtronCard
        title="Paid Invoice"
        icon={<HandCoins size={20} className="text-gray-500" />}
        amount={paid_invoice_amt}
        count={paid_invoice_count}
        type="paid"
        isLoading={isLoading}
      />

      <InvoiceCardtronCard
        title="Unpaid Invoice"
        icon={<HandHelping size={20} className="text-gray-500" />}
        amount={unpaid_invoice_amt}
        count={unpaid_invoice_count}
        type="unpaid"
        isLoading={isLoading}
      />
    </>
  )
}