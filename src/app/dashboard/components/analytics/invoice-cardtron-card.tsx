import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import SimpleShimmer from "@/components/ui/simple-shimmer"
import { formatCurrency } from "@/lib/utils-numbers"

interface InvoiceCardProps {
  title: string
  icon: JSX.Element
  amount: number | undefined
  count: number | undefined
  type?: "total" | "paid" | "unpaid" | ""
  className?: string
  isLoading?: boolean
}

export default function InvoiceCardtronCard({ title, icon, amount, count, className, isLoading, type = "" }: InvoiceCardProps) {
  const textColorClassName = {
    "total": "",
    "paid": "text-green-600",
    "unpaid": "text-red-600",
    "": ""
  }
  return (
    <Card className={`${className} relative`}>
      <SimpleShimmer isLoading={isLoading} />
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className={`text-normal font-medium ${textColorClassName[type]}`}>{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-semibold ${textColorClassName[type]}`}>{formatCurrency(amount)}</div>
        <p className="text-sm font-bold text-gray-600">/ {count} invoices</p>
      </CardContent>
    </Card>
  )
}