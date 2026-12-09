// Order number & Tracking number generation services (D-04, D-12)

/**
 * Generates an order number with format: FKO-YYMMDD-XXXXX
 * where XXXXX is 5 random uppercase alphanumeric characters.
 */
export function generateOrderNumber(date: Date = new Date(), existingOrderNumbers: string[] = []): string {
  const yy = String(date.getFullYear()).slice(-2);
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const datePrefix = `FKO-${yy}${mm}${dd}-`;

  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let uniqueNumber = "";
  let attempts = 0;

  do {
    let randomPart = "";
    for (let i = 0; i < 5; i++) {
      randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    uniqueNumber = `${datePrefix}${randomPart}`;
    attempts++;
  } while (existingOrderNumbers.includes(uniqueNumber) && attempts < 100);

  return uniqueNumber;
}

/**
 * Generates a dummy tracking number with format: FKO-TRK-XXXXXXXXXX (10 digits)
 */
export function generateTrackingNumber(): string {
  let digits = "";
  for (let i = 0; i < 10; i++) {
    digits += Math.floor(Math.random() * 10).toString();
  }
  return `FKO-TRK-${digits}`;
}

