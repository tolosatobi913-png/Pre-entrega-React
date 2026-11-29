import { useState, useEffect } from "react";
export function Footer() {
    const [equipo, setEquipo] = useState([]);

    useEffect(() => {
        fetch("/data/nosotros.json")
            .then((res) => res.json())
            .then((datos) => setEquipo(datos))
            .catch((error) => console.error("Error al cargar los datos:", error));
    }, []);

    return (
        <footer style={{ marginTop: "40px", padding: "20px", background: "#f4f4f4", borderTop: "1px solid #ccc" }}>
            <h3>Nuestro Equipo</h3>
            <div style={{ display: "flex", gap: "15px" }}>
                {equipo.map((persona) => (
                    <div key={persona.id} style={{ border: "1px solid #ddd", padding: "10px", borderRadius: "5px", background: "#fff" }}>
                        <h4>{persona.nombre}</h4>
                        <p><strong>{persona.puesto}</strong></p>
                        <p>{persona.email}</p>

                    </div>
                ))}
            </div>
        
        <p style={{ marginTop: "20px", fontSize: "0.8rem", color: "#666" }}>© 2024 Mi Empresa. Todos los derechos reservados.</p>

        </footer>
    )
}

