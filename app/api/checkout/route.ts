import { NextResponse, type NextRequest } from "next/server"
import { isProduct } from "@/lib/content/packs"
import { createCheckout } from "@/lib/dodo"

/** The buy buttons post here. Sends the buyer on to the Dodo Payments page. */
export async function POST(request: NextRequest) {
  const { origin } = request.nextUrl
  const form = await request.formData().catch(() => null)
  const product = form?.get("pack")
  if (!isProduct(product))
    return new NextResponse("Unknown pack", { status: 400 })

  try {
    return NextResponse.redirect(await createCheckout(product, origin), 303)
  } catch (error) {
    console.error("Checkout failed:", error)
    return NextResponse.redirect(`${origin}/checkout-problem`, 303)
  }
}
