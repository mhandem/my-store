
import Stripe from 'stripe'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export async function POST(req) {
  const product = await req.json()

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [{
      price_data: {
        currency: 'usd',
        product_data: { name: product.title },
        unit_amount: Math.round(product.price * 100)
      },
      quantity: 1
    }],
    mode: 'payment',
    success_url: process.env.NEXT_PUBLIC_BASE_URL + '/success',
    cancel_url: process.env.NEXT_PUBLIC_BASE_URL
  })

  return Response.json({ url: session.url })
}
