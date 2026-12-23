import accounting from "accounting"

export function random(min: number, max: number) {
  return Math.floor(Math.random() * (max - min)) + min
}

export function formatCurrency(value: number | undefined) {
  if (!value) return "-"
  return accounting.formatMoney(value, "$", 2, ",", ".").replace(/\.00$/g, "")
}

export function formatNumber(value: number | undefined) {
  if (!value) return "-"
  return accounting.formatMoney(value, "", 2, ",", ".").replace(/\.00$/g, "")
}
