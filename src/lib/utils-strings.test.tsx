import { describe, expect, it } from "vitest"

import {
  camelToKebabCase,
  convertToCapitalCase
} from "./utils-strings" // Replace 'your-file-name' with the correct path

describe("camelToKebabCase function", () => {
  it("should convert camelCase string to kebab-case", () => {
    const input = "helloWorld"
    const result = camelToKebabCase(input)
    expect(result).toBe("hello-world")
  })

  it("should handle consecutive uppercase letters correctly", () => {
    const input = "helloWorldTEST"
    const result = camelToKebabCase(input)
    expect(result).toBe("hello-world-t-e-s-t")
  })

  it("should handle leading uppercase letter correctly", () => {
    const input = "HelloWorld"
    const result = camelToKebabCase(input)
    expect(result).toBe("hello-world")
  })

  it("should handle empty string", () => {
    const input = ""
    const result = camelToKebabCase(input)
    expect(result).toBe("")
  })

  // Add more test cases as needed
})

describe("convertToCapitalCase function", () => {
  it("should convert string to Capital Case", () => {
    const input = "hello world"
    const result = convertToCapitalCase(input)
    expect(result).toBe("Hello World")
  })

  it("should handle leading uppercase letter correctly", () => {
    const input = "Hello world"
    const result = convertToCapitalCase(input)
    expect(result).toBe("Hello World")
  })

  it("should handle all uppercase input correctly", () => {
    const input = "HELLO WORLD"
    const result = convertToCapitalCase(input)
    expect(result).toBe("Hello World")
  })

  it("should handle empty string", () => {
    const input = ""
    const result = convertToCapitalCase(input)
    expect(result).toBe("")
  })

  // Add more test cases as needed
})
