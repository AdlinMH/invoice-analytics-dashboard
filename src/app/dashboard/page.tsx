import React, { Suspense } from "react"

import FilterByPeriod from "./components/filter-by-period"
import SourceToggleNModal from "./components/source-toggle-n-modal"
import DashboardAnalytics from "./components/analytics"

export default function Dashboard() {
  return (
    <div className="space-y-4">
      {/* page header */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* page title */}
        <h2 className="text-3xl font-bold tracking-tight">
          Dashboard
        </h2>

        {/* page actions */}
        <div className="flex flex-wrap items-center gap-2">
          {/* filter */}
          <Suspense fallback={null}>
            <FilterByPeriod />
          </Suspense>

          {/* source table toggle and modal */}
          <Suspense fallback={null}>
            <SourceToggleNModal />
          </Suspense>
        </div>
      </div>

      {/* charts */}
      <Suspense fallback={null}>
        <DashboardAnalytics />
      </Suspense>
    </div>
  )
}
