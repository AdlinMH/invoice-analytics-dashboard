import { beforeEach, describe, expect, it } from "vitest"

import {
  cn,
  getHost,
  initPiePlot,
  initStackBarPlot,
  initBarPlot
} from "./utils" // Replace 'your-file-name' with the correct path

describe("cn function", () => {
  it("should merge class names correctly", () => {
    const result = cn("class1", "class2", { "class3": true, "class4": false })
    expect(result).toBe("class1 class2 class3")
  })

  // Add more test cases as needed
})

describe("getHost function", () => {
  it("should return baseURL with trailing slash when baseURL is provided", () => {
    const baseURL = "subdomain.domain.com"
    const result = getHost(baseURL)
    expect(result).toBe(`${window.location.origin}/subdomain.domain.com`)
  })

  it("should return baseURL as is when it already has a trailing slash", () => {
    const baseURL = "subdomain.domain.com/"
    const result = getHost(baseURL)
    expect(result).toBe(`${window.location.origin}/subdomain.domain.com/`)
  })

  it("should return window.location.origin when baseURL is not provided", () => {
    const result = getHost()
    expect(result).toBe(`${window.location.origin}/`)
  })

  // Add more test cases as needed
})

describe("D3 charts", () => {
  beforeEach(() => {
    document.body.innerHTML = "<div id='wrapper'><svg id='chart' width='300' height='400'></svg></div>"
  })

  it("draws one labelled pie slice per row", () => {
    initPiePlot("#chart", [{ name: "Paid", value: 3 }, { name: "Unpaid", value: 1 }])
    expect(document.querySelectorAll("#chart path")).toHaveLength(2)
    const labels = Array.from(document.querySelectorAll("#chart text")).map((el) => el.textContent)
    expect(labels).toEqual(["Paid (3)", "Unpaid (1)"])
  })

  it("sizes stacked segments in proportion to their amounts", () => {
    initStackBarPlot("chart", "wrapper", [{ group: "Invoice Amount", paid: 300, unpaid: 100 }])
    const heights = Array.from(document.querySelectorAll("#chart rect")).map((el) => Number(el.getAttribute("height")))
    expect(heights).toHaveLength(2)
    expect(heights[0] / heights[1]).toBeCloseTo(3)
  })

  it("keeps a single tooltip when the stacked bar is redrawn", () => {
    const data = [{ group: "Invoice Amount", paid: 300, unpaid: 100 }]
    initStackBarPlot("chart", "wrapper", data)
    initStackBarPlot("chart", "wrapper", data)
    expect(document.querySelectorAll("#wrapper .tooltip")).toHaveLength(1)
  })

  it("draws a paid and an unpaid bar for every group", () => {
    initBarPlot("chart", "wrapper", [
      { group: "Project A", paid_invoice_count: 2, unpaid_invoice_count: 1 },
      { group: "Project B", paid_invoice_count: 4, unpaid_invoice_count: 0 },
    ])
    expect(document.querySelectorAll("#chart rect")).toHaveLength(4)
  })
})
