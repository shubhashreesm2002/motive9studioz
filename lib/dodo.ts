/** Only a setting of exactly live_mode takes real money. */
const API =
  process.env.DODO_PAYMENTS_ENVIRONMENT === "live_mode"
    ? "https://live.dodopayments.com"
    : "https://test.dodopayments.com"

/** Opens a Dodo Payments checkout for one product and returns the address of its payment page. */
export async function createCheckout(
  product: string,
  siteUrl: string
): Promise<string> {
  const setting = `DODO_PRODUCT_${product.toUpperCase().replace("-", "_")}`
  const key = process.env.DODO_PAYMENTS_API_KEY
  const productId = process.env[setting]
  if (!key || !productId)
    throw new Error(`DODO_PAYMENTS_API_KEY or ${setting} is not set`)

  const response = await fetch(`${API}/checkouts`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      product_cart: [{ product_id: productId, quantity: 1 }],
      return_url: `${siteUrl}/thank-you`,
      cancel_url: `${siteUrl}/#pricing`,
      metadata: { pack: product },
    }),
    signal: AbortSignal.timeout(15_000),
  })
  if (!response.ok) {
    throw new Error(
      `Dodo answered ${response.status}: ${await response.text()}`
    )
  }
  const { checkout_url } = (await response.json()) as {
    checkout_url?: string | null
  }
  if (!checkout_url) throw new Error("Dodo returned no checkout address")
  return checkout_url
}
