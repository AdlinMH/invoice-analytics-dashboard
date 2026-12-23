export function camelToKebabCase(input: string): string {
  // Split the input string into words
  const words = input.split(/(?=[A-Z])/)
  // Convert each word to lowercase and join them with hyphens
  const kebabCaseString = words.map((word) => word.toLowerCase()).join("-")
  return kebabCaseString
}

export function convertToCapitalCase(text: string): string {
  // Split the text into words
  const words = text.split(/\s+/)
  // Capitalize the first letter of each word and join them back
  const capitalCaseText = words.map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(" ")
  return capitalCaseText
}
