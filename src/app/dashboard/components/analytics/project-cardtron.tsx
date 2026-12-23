import { BookText, Building2 } from "lucide-react"

import ProjectCardtronCard from "./project-cardtron-card"
import { GET_AnalyticProjectRes } from "@/endpoints/analytic-project"

interface DashboardProjectCardtronProps {
  data: GET_AnalyticProjectRes | null | undefined
  isLoading: boolean
}

export default function DashboardProjectCardtron({ data, isLoading }: DashboardProjectCardtronProps) {
  const {
    settled_project_count,
    total_project_count,
    settled_budget_code_count,
    total_budget_code_count
  } = data || {}

  return (
    <>
      <ProjectCardtronCard
        title="Project Settlement"
        icon={<Building2 size={16} className="text-gray-500" />}
        settledCount={settled_project_count}
        totalCount={total_project_count}
        className="lg:row-span-2"
        svgId={"dashboard-plot-project-count-pie"}
        svgComponent={() => (<svg id="dashboard-plot-project-count-pie" width="150" height="150"></svg>)}
        unit="projects"
        isLoading={isLoading}
      />
      <ProjectCardtronCard
        title="Budget Code Settlement"
        icon={<BookText size={20} className="text-gray-500" />}
        settledCount={settled_budget_code_count}
        totalCount={total_budget_code_count}
        className="lg:row-span-2"
        svgId={"dashboard-plot-budget-code-count-pie"}
        svgComponent={() => (<svg id="dashboard-plot-budget-code-count-pie" width="150" height="150"></svg>)}
        unit="budget codes"
        isLoading={isLoading}
      />
    </>
  )
}