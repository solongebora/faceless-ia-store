
import products from '../data/products.json'
import axios from 'axios'

export default function Home() {
  async function buy(productId) {
    const res = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({productId})
    })
    const data = await res.json()
    if(data.sessionUrl) window.location = data.sessionUrl
    else alert('Erreur de création de session')
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Faceless IA Store — Pack Side Hustles IA</h1>
        <a className="small" href="/admin">Admin</a>
      </div>
      <p className="small">Vends des produits digitaux (ebooks, templates, prompts). Paiement sécurisé Stripe.</p>
      {products.map(p=> (
        <div className="card" key={p.id}>
          <h3>{p.title} — {p.price}€</h3>
          <p className="small">{p.description}</p>
          <div style={{marginTop:8}}>
            <button className="button" onClick={()=>buy(p.id)}>Acheter</button>
          </div>
        </div>
      ))}
    </div>
  )
}
