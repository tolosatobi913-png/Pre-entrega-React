import { Link } from 'react-router-dom'

export function Inicio() {
  return (
    <div className="homePage">
      <section className="homeHero">
        <p className="homeEyebrow">Todo lo que buscas, en un solo lugar</p>
        <h1>Bienvenido a nuestra tienda</h1>
        <p className="homeIntro">
          Explora nuestro catálogo y encuentra productos pensados para ti.
        </p>
        <Link className="homeCta" to="/productos">
          Ver productos
        </Link>
      </section>

      <section className="homeBenefits" aria-label="Beneficios de la tienda">
        <article className="homeBenefit">
          <span aria-hidden="true">📦</span>
          <div>
            <h2>Envíos a todo el país</h2>
            <p>Recibe tus compras donde estés.</p>
          </div>
        </article>
        <article className="homeBenefit">
          <span aria-hidden="true">💳</span>
          <div>
            <h2>Compra fácil y segura</h2>
            <p>Una experiencia de compra simple y confiable.</p>
          </div>
        </article>
      </section>
    </div>
  )
}