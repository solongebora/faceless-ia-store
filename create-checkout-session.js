
import Stripe from 'stripe'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

const PRODUCTS = {
  'pack-ia-sidehustles': {price_cents: 4700, name: 'Pack IA Side Hustles'},
  'template-notion': {price_cents: 1900, name: 'Template Notion IA'}
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const { productId } = req.body
  const product = PRODUCTS[productId]
  if(!product) return res.status(400).json({error:'Produit inconnu'})
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    line_items: [{price_data: {currency: 'eur', product_data: {name: product.name}, unit_amount: product.price_cents}, quantity:1}],
    success_url: `${process.env.DOMAIN}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.DOMAIN}/`,
    metadata: {productId}
  })
  return res.json({sessionUrl: session.url})
}
