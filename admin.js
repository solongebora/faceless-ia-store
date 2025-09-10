
import products from '../data/products.json'
export default function Admin() {
  return (
    <div className="container">
      <h2>Admin (édition rapide)</h2>
      <p className="small">Modifier `data/products.json` et redeployer pour changer l'offre.</p>
      {products.map(p=> <div key={p.id} className="card"><h3>{p.title}</h3><p className="small">{p.description}</p></div>)}
    </div>
  )
}
