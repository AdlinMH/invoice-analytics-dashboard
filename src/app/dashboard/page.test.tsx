import { expect, test } from "vitest"
import { render, screen } from "@testing-library/react"

import FilterByPeriod from "./components/filter-by-period"

test("Dashboard Page", () => {
  render(<FilterByPeriod />)
  expect(screen.getByRole("tab", { name: "All" })).toBeDefined()
})
