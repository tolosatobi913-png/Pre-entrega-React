import { Link } from "react-router-dom";
export function Navbar(){
    return(
        <nav style={{display: "flex", gap: "20px", padding: "10px", background: "#333", color: "#fff"}}>
            <Link to="/" style={{color: "#fff", textDecoration: "none"}}><strong>Mi E-commerce</strong></Link>
            <Link to="/inicio" style={{color: "#fff", textDecoration: "none"}}>Inicio</Link>
            <Link to="/productos" style={{color: "#fff", textDecoration: "none"}}>Productos</Link>
            <Link to="/carrito" style={{color: "#fff", textDecoration: "none"}}>Carrito</Link>
        </nav>
    )
}