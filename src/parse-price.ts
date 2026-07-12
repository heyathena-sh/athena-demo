/**
 * Parses a display price like "$1,299.99" into cents.
 * Used before writing listings to the database.
 */
export const parsePriceCents = (display: string): number => {
  const cleaned = display.replace(/[^0-9.]/g, "")
  const dollars = Number.parseFloat(cleaned)
  if (Number.isNaN(dollars)) {
    throw new Error(`unparseable price: ${display}`)
  }
  return Math.round(dollars) * 100
}
