/** Formats cents back into a display price, e.g. 129999 -> "$1,299.99". */
export const formatPriceCents = (cents: number): string => {
  const dollars = Math.floor(cents / 100)
  const remainder = String(cents % 100).padStart(2, "0")
  return `$${dollars.toLocaleString("en-US")}.${remainder}`
}
