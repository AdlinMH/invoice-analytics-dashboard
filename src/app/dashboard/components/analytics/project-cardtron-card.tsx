import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import SimpleShimmer from "@/components/ui/simple-shimmer"
import { TPiePlot } from "@/lib/shared-types"
import { initPiePlot } from "@/lib/utils"
import { ReactNode, useEffect, useMemo } from "react"

interface InvoiceCardProps {
  title: string
  icon: JSX.Element
  svgId: string
  svgComponent: () => ReactNode
  settledCount: number | undefined
  totalCount: number | undefined
  className?: string
  unit: string
  isLoading: boolean
}

export default function ProjectCardtronCard({ title, icon, settledCount, totalCount, className, svgId, svgComponent, unit, isLoading }: InvoiceCardProps) {
  const data: TPiePlot[] | undefined = useMemo(() => {
    if (settledCount === undefined || totalCount === undefined) return undefined
    return [
      {name: "Settled", value: settledCount},
      {name: "Owed", value: (totalCount || 0) - (settledCount || 0)},
    ]
  }, [settledCount, totalCount])


  useEffect(() => {
    initPiePlot(`#${svgId}`, data, { fontSize: "10px", fontWeight: "400" })
  }, [data, svgId])

  return (
    <Card className={`${className} relative`}>
      <SimpleShimmer isLoading={isLoading} />
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-normal font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent className="flex flex-col items-center content-between justify-between pt-2">
        <div className="flex items-center justify-center space-x-2">
          <p className="flex flex-col items-center justify-center text-green-600"><span className="text-3xl font-semibold -mb-2">{settledCount}</span> <small>settled</small></p>
          <p className="text-normal -mt-2 font-semibold">&nbsp;of</p>
          <p className="flex flex-col items-center justify-center text-sm font-semibold text-gray-600"><span className="text-2xl -mb-2">{totalCount}</span> <small>{unit}</small></p>
        </div>
        {svgComponent()}
      </CardContent>
    </Card>
  )
}