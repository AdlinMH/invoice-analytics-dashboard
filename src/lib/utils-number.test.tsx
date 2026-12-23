import { describe, expect, it } from "vitest"

import {
  random,
  formatCurrency,
  formatNumber
} from "./utils-numbers" // Replace 'your-file-name' with the correct path
// import accounting from "accounting"

describe("random function", () => {
  it("should generate a random number between min and max (inclusive)", () => {
    const min = 1
    const max = 10
    const result = random(min, max)
    expect(result).toBeGreaterThanOrEqual(min)
    expect(result).toBeLessThanOrEqual(max)
    expect(Number.isInteger(result)).toBe(true)
  })

  // Add more test cases as needed
})

describe("formatCurrency function", () => {
  it("should format a number as currency with $ symbol and 2 decimal places", () => {
    const value = 1234.5678
    const result = formatCurrency(value)
    expect(result).toBe("$1,234.57")
  })

  it('should return "-" when value is undefined', () => {
    const result = formatCurrency(undefined)
    expect(result).toBe("-")
  })

  // Add more test cases as needed
})

describe("formatNumber function", () => {
  it("should format a number with 2 decimal places", () => {
    const value = 1234.5678
    const result = formatNumber(value)
    expect(result).toBe("1,234.57")
  })

  it('should return "-" when value is undefined', () => {
    const result = formatNumber(undefined)
    expect(result).toBe("-")
  })

  // Add more test cases as needed
})
